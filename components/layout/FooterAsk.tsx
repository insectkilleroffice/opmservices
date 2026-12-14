"use client";

import { useState, type FormEvent } from "react";
import { useChat } from "@/components/chat/ChatProvider";
import { Icon } from "@/components/ui/Icon";

/** A one-line box: the typed pest problem carries into the live chat. */
export function FooterAsk() {
  const openChat = useChat();
  const [issue, setIssue] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = issue.trim();
    openChat(trimmed ? { issue: trimmed } : undefined);
    setIssue("");
  }

  return (
    <form onSubmit={submit} className="mt-6 flex max-w-sm gap-1.5">
      <input
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        maxLength={300}
        placeholder="Your pest problem"
        aria-label="Your pest problem"
        className="h-12 min-w-0 flex-1 rounded-md border border-white/30 bg-transparent px-4 text-base text-white placeholder:text-white/55 focus:border-teal"
      />
      <button
        type="submit"
        aria-label="Start live chat"
        aria-haspopup="dialog"
        className="grid h-12 w-14 shrink-0 place-items-center rounded-md bg-teal text-white transition-colors hover:bg-teal-dark"
      >
        <Icon name="send" />
      </button>
    </form>
  );
}
