"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLevel } from "@/lib/useLevel";
import { createRecognition, speak, speechRecognitionSupported, stopSpeaking, type Recognition } from "@/lib/speech";
import type { ChatMessage, Mode, TutorReply } from "@/lib/types";
import { LevelPicker } from "./LevelPicker";

type Props = {
  mode: Mode;
  scenarioId?: string;
  opening: string;
  goal?: string;
};

export function Conversation({ mode, scenarioId, opening, goal }: Props) {
  const [level, setLevel] = useLevel();
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: opening }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [micSupported, setMicSupported] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isCall = mode === "call";

  useEffect(() => {
    setMicSupported(speechRecognitionSupported());
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || loading) return;
      setError(null);
      setInput("");
      const next: ChatMessage[] = [...messages, { role: "user", content }];
      setMessages(next);
      setLoading(true);
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            level,
            scenarioId,
            messages: next.map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        const data = (await res.json()) as TutorReply | { error: string };
        if (!res.ok || "error" in data) {
          throw new Error("error" in data ? data.error : "Erreur du serveur.");
        }
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply, meta: data }]);
        if (isCall) speak(data.reply);
      } catch (e) {
        setMessages(messages); // remove the unanswered message
        setInput(content);
        setError(e instanceof Error ? e.message : "Une erreur est survenue.");
      } finally {
        setLoading(false);
      }
    },
    [isCall, level, loading, messages, mode, scenarioId],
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

  const last = messages[messages.length - 1];
  const suggestions = !loading && last.role === "assistant" ? (last.meta?.suggestions ?? []) : [];

  return (
    <div className="chat">
      <div className="messages">
        <LevelPicker level={level} onChange={setLevel} compact />
        {goal && (
          <div className="goal">
            🎯 <strong>Objectif :</strong> {goal}
          </div>
        )}
        {isCall && !micSupported && (
          <div className="notice">
            Ton navigateur ne permet pas la reconnaissance vocale. Utilise Chrome sur Android ou ordinateur, ou écris
            tes réponses ci-dessous.
          </div>
        )}
        {messages.map((m, i) => (
          <MessageView key={i} message={m} next={messages[i + 1]} />
        ))}
        {loading && <div className="typing">Ama écrit…</div>}
        {error && <div className="error">{error}</div>}
        <div ref={bottomRef} />
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions" aria-label="Suggestions de réponse">
          {suggestions.map((s) => (
            <button key={s} onClick={() => (isCall ? speak(s) : setInput(s))} title={isCall ? "Écouter" : "Utiliser"}>
              {isCall ? "🔊 " : ""}
              {s}
            </button>
          ))}
        </div>
      )}

      {isCall && micSupported ? (
        <div className="call-panel">
          <div className="call-status">
            {listening ? (
              <span className="interim">{interim || "Je t'écoute… parle en anglais"}</span>
            ) : loading ? (
              "Ama réfléchit…"
            ) : (
              "Appuie sur le micro et parle"
            )}
          </div>
          <button
            className={`big-mic ${listening ? "on" : ""}`}
            onClick={toggleMic}
            disabled={loading}
            aria-label={listening ? "Arrêter" : "Parler"}
          >
            {listening ? "■" : "🎤"}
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
              className={`round mic ${listening ? "on" : ""}`}
              onClick={toggleMic}
              aria-label={listening ? "Arrêter la dictée" : "Dicter en anglais"}
            >
              🎤
            </button>
          )}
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
            placeholder="Écris en anglais…"
            maxLength={1200}
            aria-label="Ton message"
          />
          <button type="submit" className="round send" disabled={loading || !input.trim()} aria-label="Envoyer">
            ➤
          </button>
        </form>
      )}
    </div>
  );
}

function MessageView({ message, next }: { message: ChatMessage; next?: ChatMessage }) {
  if (message.role === "user") {
    // Feedback on a user message arrives with the tutor's next reply.
    const meta = next?.role === "assistant" ? next.meta : undefined;
    return (
      <div className="bubble-row user">
        <div className="bubble">{message.content}</div>
        {meta && (
          <div className="feedback">
            {meta.corrections.length === 0 ? (
              <div className="perfect">✓ Parfait, aucune faute !</div>
            ) : (
              meta.corrections.map((c, i) => (
                <div className="correction" key={i}>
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
    <div className="bubble-row assistant">
      <div className="bubble">
        {message.content}
        {message.meta?.reply_fr && <span className="fr"><b>FR</b>{message.meta.reply_fr}</span>}
      </div>
      <button className="speak" onClick={() => speak(message.content)} aria-label="Écouter la phrase">
        🔊 Écouter
      </button>
      {message.meta?.tip_fr && <div className="tip">💡 {message.meta.tip_fr}</div>}
    </div>
  );
}
