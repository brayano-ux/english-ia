import { NextResponse } from "next/server";
import { z } from "zod";
import { askTutor, TutorError } from "@/lib/tutor";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_MESSAGES = 30;
const MAX_CHARS = 1200;

const BodySchema = z.object({
  mode: z.enum(["chat", "call", "roleplay"]),
  level: z.enum(["debutant", "intermediaire", "avance"]),
  scenarioId: z.string().max(64).optional(),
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
  const history = body.messages.slice(-MAX_MESSAGES);
  if (history[0].role === "assistant") {
    history.unshift({ role: "user", content: "(The conversation starts.)" });
  }
  if (history[history.length - 1].role !== "user") {
    return NextResponse.json({ error: "Le dernier message doit venir de l'apprenant." }, { status: 400 });
  }

  try {
    const reply = await askTutor({
      mode: body.mode,
      level: body.level,
      scenarioId: body.scenarioId,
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
