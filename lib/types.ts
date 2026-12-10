export type Level = "debutant" | "intermediaire" | "avance";

export type Mode =
  | "chat"
  | "call"
  | "roleplay"
  | "character"
  | "debate"
  | "word"
  | "sentence"
  | "dialogue"
  | "photo";

export const LEVELS: { id: Level; label: string; detail: string }[] = [
  { id: "debutant", label: "Débutant", detail: "Je connais quelques mots" },
  { id: "intermediaire", label: "Intermédiaire", detail: "Je me débrouille" },
  { id: "avance", label: "Avancé", detail: "Je veux être fluide" },
];

export type Correction = {
  original: string;
  corrected: string;
  explanation_fr: string;
};

export type TutorReply = {
  reply: string;
  reply_fr: string;
  corrections: Correction[];
  tip_fr: string;
  suggestions: string[];
};

export type ChatMessage =
  | { role: "user"; content: string; image?: boolean }
  | { role: "assistant"; content: string; meta?: TutorReply };
