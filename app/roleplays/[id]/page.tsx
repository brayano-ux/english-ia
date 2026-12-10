import { notFound } from "next/navigation";
import { Conversation } from "@/components/Conversation";
import { getScenario, SCENARIOS } from "@/lib/scenarios";

export function generateStaticParams() {
  return SCENARIOS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `${getScenario(id)?.titre ?? "Mise en situation"} · Afrikenglish` };
}

export default async function RoleplayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scenario = getScenario(id);
  if (!scenario) notFound();
  return (
    <Conversation
      mode="roleplay"
      targetId={scenario.id}
      title={scenario.titre}
      avatar={{ initials: scenario.emoji, variant: 5 }}
      opening={scenario.opening}
      goal={`Objectif : ${scenario.objectif}`}
      back="/roleplays"
    />
  );
}
