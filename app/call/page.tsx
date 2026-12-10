import { Conversation } from "@/components/Conversation";

export const metadata = { title: "Appel avec Ama · Afrikenglish" };

export default function Page() {
  return (
    <Conversation
      mode="call"
      title="Appel avec Ama"
      avatar={{ initials: "A", variant: 0 }}
      opening={"Hello, it's Ama! Thanks for calling. How is your day going so far?"}
    />
  );
}
