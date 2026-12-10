import { Conversation } from "@/components/Conversation";

export const metadata = { title: "Ama · Afrikenglish" };

export default function Page() {
  return (
    <Conversation
      mode="chat"
      title="Ama"
      avatar={{ initials: "A", variant: 0 }}
      opening={"Hello! I'm Ama, your English tutor. How are you today? Tell me a little about yourself: where are you from?"}
    />
  );
}
