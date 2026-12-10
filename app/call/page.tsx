import { Conversation } from "@/components/Conversation";
import { TopBar } from "@/components/TopBar";

export const metadata = { title: "Appeler Ama - Afrikenglish" };

export default function CallPage() {
  return (
    <>
      <TopBar title="📞 Appel avec Ama" back="/" />
      <Conversation
        mode="call"
        opening="Hello, it's Ama! Thanks for calling. How is your day going so far?"
      />
    </>
  );
}
