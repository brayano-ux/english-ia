import { notFound } from "next/navigation";
import { Conversation } from "@/components/Conversation";
import { DEBATES, getDebate } from "@/lib/content";

export function generateStaticParams() {
  return DEBATES.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `${getDebate(id)?.titre ?? "Débat"} · Afrikenglish` };
}

export default async function DebatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const debate = getDebate(id);
  if (!debate) notFound();
  return (
    <Conversation
      mode="debate"
      targetId={debate.id}
      title="Débat"
      opening={debate.opening}
      goal={debate.titre}
      back="/debats"
    />
  );
}
