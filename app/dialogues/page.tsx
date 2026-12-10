import { Conversation } from "@/components/Conversation";

export const metadata = { title: "Dialogues · Afrikenglish" };

export default function Page() {
  return (
    <Conversation
      mode="dialogue"
      title="Dialogues"
      avatar={{ initials: "A", variant: 0 }}
      opening={"Let's read a short dialogue together, then I will ask you questions. Type ready to start, or choose a place: bus station, office, market, campus..."}
    />
  );
}
