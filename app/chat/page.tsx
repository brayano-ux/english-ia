import { Conversation } from "@/components/Conversation";
import { TopBar } from "@/components/TopBar";

export const metadata = { title: "Discuter avec Ama - Afrikenglish" };

export default function ChatPage() {
  return (
    <>
      <TopBar title="💬 Discuter avec Ama" back="/" />
      <Conversation
        mode="chat"
        opening="Hello! I'm Ama, your English tutor. How are you today? Tell me a little about yourself: where are you from?"
      />
    </>
  );
}
