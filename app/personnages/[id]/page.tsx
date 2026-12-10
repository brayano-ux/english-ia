import { notFound } from "next/navigation";
import { Conversation } from "@/components/Conversation";
import { CHARACTERS, getCharacter } from "@/lib/content";

export function generateStaticParams() {
  return CHARACTERS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `${getCharacter(id)?.name ?? "Personnage"} · Afrikenglish` };
}

export default async function CharacterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const character = getCharacter(id);
  if (!character) notFound();
  const index = CHARACTERS.indexOf(character);
  return (
    <Conversation
      mode="character"
      targetId={character.id}
      title={character.name}
      avatar={{ initials: character.initials, variant: (index + 1) % 6 }}
      opening={character.opening}
      back="/personnages"
    />
  );
}
