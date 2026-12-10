import { Conversation } from "@/components/Conversation";

export const metadata = { title: "Phrases · Afrikenglish" };

export default function Page() {
  return (
    <Conversation
      mode="sentence"
      title="Phrases"
      avatar={{ initials: "A", variant: 0 }}
      opening={"Let's practise translation! I give you a sentence in French, you write it in English. Translate: « Je vais au marché pour acheter des tomates. »"}
    />
  );
}
