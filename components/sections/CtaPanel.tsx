"use client";

import { useState } from "react";
import { useChat } from "@/components/chat/ChatProvider";
import { PESTS } from "@/components/chat/flow";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";

/** Frosted panel: pick a pest, then continue in the chat. */
export function CtaPanel() {
  const openChat = useChat();
  const [pest, setPest] = useState("");

  return (
    <div className="grid gap-3 rounded-[2rem] bg-white/25 p-3 backdrop-blur-md sm:grid-cols-[1fr_10rem] sm:p-4">
      <div className="flex flex-col justify-center rounded-3xl bg-white p-5">
        <Select label="Your pest problem" placeholder="Choose a pest" options={PESTS} value={pest} onChange={setPest} />
      </div>
      <button
        type="button"
        onClick={() => openChat(pest ? { issue: pest } : undefined)}
        aria-haspopup="dialog"
        className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-3xl bg-ink p-4 font-bold text-white transition-colors hover:bg-teal-dark"
      >
        Start Live Chat
        <Icon name="chat" className="size-10" />
      </button>
    </div>
  );
}
