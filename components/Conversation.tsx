"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { recordExchange, useProfile } from "@/lib/store";
import { createRecognition, speak, speechRecognitionSupported, stopSpeaking, type Recognition } from "@/lib/speech";
import { LEVELS, type ChatMessage, type Mode, type TutorReply } from "@/lib/types";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";

type Props = {
  mode: Mode;
  targetId?: string;
  title: string;
  /** Avatar initials and colour variant (0-5) of who the learner talks to. */
  avatar?: { initials: string; variant?: number };
  opening: string;
  goal?: string;
  back?: string;
};

const MAX_PHOTO_SIDE = 1024;

export function Conversation({ mode, targetId, title, avatar, opening, goal, back = "/" }: Props) {
  const [profile] = useProfile();
  const storageKey = `afrikenglish.conv.${mode}${targetId ? `.${targetId}` : ""}`;
  const initial: ChatMessage[] = [{ role: "assistant", content: opening }];
  const [messages, setMessages] = useState<ChatMessage[]>(initial);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [micSupported, setMicSupported] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const recognitionRef = useRef<Recognition | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const isCall = mode === "call";
  const isPhoto = mode === "photo";
  const levelLabel = LEVELS.find((l) => l.id === profile.level)?.label;

  // Restore the last conversation of this mode (photos are not kept: too large).
  useEffect(() => {
    setMicSupported(speechRecognitionSupported());
    if (!isPhoto) {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) setMessages(JSON.parse(saved));
      } catch {
        /* ignore a corrupted save */
      }
    }
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  useEffect(() => {
    if (isPhoto || messages.length < 2) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages.slice(-40)));
    } catch {
      /* storage full: keep going without saving */
    }
  }, [isPhoto, messages, storageKey]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const restart = () => {
    stopSpeaking();
    localStorage.removeItem(storageKey);
    setMessages(initial);
    setPhoto(null);
    setError(null);
    setInput("");
  };

  const send = useCallback(
    async (text: string, image?: string) => {
      const content = text.trim();
      if (!content || loading) return;
      setError(null);
      setInput("");
      const next: ChatMessage[] = [...messages, { role: "user", content, ...(image ? { image: true } : {}) }];
      setMessages(next);
      setLoading(true);
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            level: profile.level,
            targetId,
            name: profile.name || undefined,
            image: image ?? photo ?? undefined,
            messages: next.map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        const data = (await res.json()) as TutorReply | { error: string };
        if (!res.ok || "error" in data) {
          throw new Error("error" in data ? data.error : "Erreur du serveur.");
        }
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply, meta: data }]);
        recordExchange(mode, data.corrections);
        if (isCall) speak(data.reply);
      } catch (e) {
        setMessages(messages);
        if (!image) setInput(content);
        setError(e instanceof Error ? e.message : "Une erreur est survenue.");
      } finally {
        setLoading(false);
      }
    },
    [isCall, loading, messages, mode, photo, profile.level, profile.name, targetId],
  );

  const toggleMic = useCallback(() => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const rec = createRecognition();
    if (!rec) {
      setError("La reconnaissance vocale n'est pas disponible sur ce navigateur. Essaie Chrome sur Android.");
      return;
    }
    stopSpeaking();
    recognitionRef.current = rec;
    let finalText = "";
    rec.onresult = (e) => {
      let interimText = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interimText += r[0].transcript;
      }
      setInterim(finalText + interimText);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setError("Autorise l'accès au micro pour parler avec Ama.");
      } else if (e.error !== "no-speech" && e.error !== "aborted") {
        setError("Le micro a rencontré un problème. Réessaie.");
      }
    };
    rec.onend = () => {
      setListening(false);
      setInterim("");
      if (finalText.trim()) {
        if (isCall) void send(finalText);
        else setInput((prev) => (prev ? `${prev} ${finalText.trim()}` : finalText.trim()));
      }
    };
    setError(null);
    setListening(true);
    rec.start();
  }, [isCall, listening, send]);

  const onPhotoChosen = async (file: File | undefined) => {
    if (!file) return;
    try {
      const dataUrl = await resizeImage(file);
      setPhoto(dataUrl);
      void send("Here is my photo.", dataUrl);
    } catch {
      setError("Impossible de lire cette image. Essaie une autre photo.");
    }
  };

  const last = messages[messages.length - 1];
  const suggestions = !loading && last.role === "assistant" ? (last.meta?.suggestions ?? []) : [];
  const waitingForPhoto = isPhoto && !photo;

  return (
    <div className="chat">
      <header className="topbar">
        <Link href={back} className="icon-btn" aria-label="Retour">
          <Icon name="back" />
        </Link>
        <div className="title">
          <Avatar initials={avatar?.initials ?? "A"} variant={avatar?.variant} />
          <div style={{ minWidth: 0 }}>
            <strong>{title}</strong>
            <small>{loading ? "écrit…" : `Niveau ${levelLabel?.toLowerCase()}`}</small>
          </div>
        </div>
        {messages.length > 1 && (
          <button className="icon-btn" onClick={restart} aria-label="Nouvelle conversation" title="Recommencer">
            <Icon name="restart" size={20} />
          </button>
        )}
      </header>

      <div className="messages">
        {goal && (
          <div className="banner">
            <Icon name="target" size={18} />
            <span>{goal}</span>
          </div>
        )}
        {isCall && !micSupported && (
          <div className="banner">
            <Icon name="mic" size={18} />
            <span>
              Ton navigateur ne permet pas la reconnaissance vocale. Utilise Chrome sur Android, ou écris tes réponses.
            </span>
          </div>
        )}
        {messages.map((m, i) => (
          <MessageView key={i} message={m} next={messages[i + 1]} photo={m.role === "user" && m.image ? photo : null} />
        ))}
        {loading && (
          <div className="typing" aria-label="Ama écrit">
            <i />
            <i />
            <i />
          </div>
        )}
        {error && <div className="error">{error}</div>}
        <div ref={bottomRef} />
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions" aria-label="Suggestions de réponse">
          {suggestions.map((s) => (
            <button key={s} onClick={() => (isCall ? speak(s) : setInput(s))}>
              {s}
            </button>
          ))}
        </div>
      )}

      {waitingForPhoto ? (
        <div className="photo-start">
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={(e) => onPhotoChosen(e.target.files?.[0])}
          />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => onPhotoChosen(e.target.files?.[0])}
          />
          <button className="btn" onClick={() => cameraRef.current?.click()} disabled={loading}>
            <Icon name="camera" size={20} /> Caméra
          </button>
          <button className="btn ghost" onClick={() => fileRef.current?.click()} disabled={loading}>
            <Icon name="image" size={20} /> Galerie
          </button>
        </div>
      ) : isCall && micSupported ? (
        <div className="call-panel">
          <div className="call-status">
            {listening ? <em>{interim || "Je t'écoute…"}</em> : loading ? "Ama réfléchit…" : "Appuie et parle en anglais"}
          </div>
          <button
            className={`big-mic ${listening ? "on" : ""}`}
            onClick={toggleMic}
            disabled={loading}
            aria-label={listening ? "Arrêter" : "Parler"}
          >
            <Icon name={listening ? "stop" : "mic"} size={30} />
          </button>
        </div>
      ) : (
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
        >
          {micSupported && (
            <button
              type="button"
              className={`mic ${listening ? "on" : ""}`}
              onClick={toggleMic}
              aria-label={listening ? "Arrêter la dictée" : "Dicter en anglais"}
            >
              <Icon name={listening ? "stop" : "mic"} size={20} />
            </button>
          )}
          <div className="field">
            <textarea
              rows={1}
              value={listening ? interim : input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              placeholder={mode === "sentence" ? "Ta traduction en anglais…" : "Écris en anglais…"}
              maxLength={1200}
              aria-label="Ton message"
            />
            <button type="submit" className="send" disabled={loading || !input.trim()} aria-label="Envoyer">
              <Icon name="send" size={18} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function MessageView({ message, next, photo }: { message: ChatMessage; next?: ChatMessage; photo: string | null }) {
  if (message.role === "user") {
    // Feedback on a learner's message arrives with the tutor's next reply.
    const meta = next?.role === "assistant" ? next.meta : undefined;
    return (
      <div className="msg user">
        {photo && <img src={photo} alt="Ta photo" className="photo-thumb" />}
        {!message.image && <div className="bubble">{message.content}</div>}
        {meta && !message.image && (
          <div className="feedback">
            {meta.corrections.length === 0 ? (
              <span className="ok">
                <Icon name="check" size={16} /> Parfait
              </span>
            ) : (
              meta.corrections.map((c, i) => (
                <div className="fix" key={i}>
                  <del>{c.original}</del> → <ins>{c.corrected}</ins>
                  <p>{c.explanation_fr}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="msg assistant">
      <div className="bubble">
        {message.content}
        {message.meta?.reply_fr && <span className="fr">{message.meta.reply_fr}</span>}
      </div>
      <div className="msg-actions">
        <button onClick={() => speak(message.content)} aria-label="Écouter">
          <Icon name="volume" size={16} /> Écouter
        </button>
      </div>
      {message.meta?.tip_fr && (
        <div className="tip">
          <Icon name="bulb" size={16} />
          <span>{message.meta.tip_fr}</span>
        </div>
      )}
    </div>
  );
}

/** Shrinks a photo to at most 1024px and JPEG, to keep requests small on mobile data. */
function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("canvas"));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}
