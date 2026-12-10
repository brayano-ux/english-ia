import type Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { askTutor, TutorError } from "@/lib/tutor";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_MESSAGES = 30;
const MAX_CHARS = 1200;
// About 1.5 MB of base64: the client resizes photos well below this.
const MAX_IMAGE_CHARS = 2_000_000;
const IMAGE_PATTERN = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;

const BodySchema = z.object({
  mode: z.enum(["chat", "call", "roleplay", "character", "debate", "word", "sentence", "dialogue", "photo"]),
  level: z.enum(["debutant", "intermediaire", "avance"]),
  targetId: z.string().max(64).optional(),
  name: z
    .string()
    .max(40)
    .regex(/^[\p{L}\p{M} '-]*$/u)
    .optional(),
  image: z.string().max(MAX_IMAGE_CHARS).regex(IMAGE_PATTERN).optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(MAX_CHARS),
      }),
    )
    .min(1),
});

export async function POST(request: Request) {
  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Keep only the most recent turns. The API needs the history to start with a user turn:
  // conversations open with the tutor's greeting, so put a neutral start marker in front.
  const messages = body.messages.slice(-MAX_MESSAGES);
  if (messages[0].role === "assistant") {
    messages.unshift({ role: "user", content: "(The conversation starts.)" });
  }
  if (messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Le dernier message doit venir de l'apprenant." }, { status: 400 });
  }

  const history: Anthropic.MessageParam[] = messages.map((m) => ({ role: m.role, content: m.content }));

  // Photo mode: attach the learner's photo to their first real message.
  if (body.mode === "photo" && body.image) {
    const match = IMAGE_PATTERN.exec(body.image);
    const index = messages.findIndex((m, i) => m.role === "user" && i > 0);
    if (match && index >= 0) {
      history[index] = {
        role: "user",
        content: [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: match[1] as "image/jpeg" | "image/png" | "image/webp",
              data: match[2],
            },
          },
          { type: "text", text: messages[index].content },
        ],
      };
    }
  }

  try {
    const reply = await askTutor({
      mode: body.mode,
      level: body.level,
      targetId: body.targetId,
      name: body.name?.trim() || undefined,
      history,
    });
    return NextResponse.json(reply);
  } catch (err) {
    if (err instanceof TutorError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error(err);
    return NextResponse.json({ error: "Erreur inattendue." }, { status: 500 });
  }
}
