import { notFound } from "next/navigation";
import { Conversation } from "@/components/Conversation";
import { TopBar } from "@/components/TopBar";
import { getScenario, SCENARIOS } from "@/lib/scenarios";

export function generateStaticParams() {
  return SCENARIOS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scenario = getScenario(id);
  return { title: scenario ? `${scenario.titre} - Afrikenglish` : "Afrikenglish" };
}

export default async function RoleplayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scenario = getScenario(id);
  if (!scenario) notFound();

  return (
    <>
      <TopBar title={`${scenario.emoji} ${scenario.titre}`} back="/roleplays" />
      <Conversation mode="roleplay" scenarioId={scenario.id} opening={scenario.opening} goal={scenario.objectif} />
    </>
  );
}
