import { Conversation } from "@/components/Conversation";

export const metadata = { title: "Photo · Afrikenglish" };

export default function Page() {
  return (
    <Conversation
      mode="photo"
      title="Photo"
      avatar={{ initials: "A", variant: 0 }}
      opening={"Show me a photo of your day: your street, your meal, your office, your family, anything! Then you will describe it in English."}
    />
  );
}
