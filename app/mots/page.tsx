import { Conversation } from "@/components/Conversation";

export const metadata = { title: "Mots · Afrikenglish" };

export default function Page() {
  return (
    <Conversation
      mode="word"
      title="Mots"
      avatar={{ initials: "A", variant: 0 }}
      opening={"Let's learn some useful words! Ready? Type yes, or tell me a topic you want: market, work, travel, school, health, money..."}
    />
  );
}
