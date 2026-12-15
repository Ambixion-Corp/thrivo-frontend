import { Inbox } from "@/features/messaging/components/Inbox";

export default function MessagesPage() {
  return (
    <div className="w-full px-2 sm:px-6 py-2 sm:py-4 h-[calc(100dvh-4rem-76px)] lg:h-[calc(100dvh-4rem)] flex flex-col">
      <Inbox />
    </div>
  );
}
