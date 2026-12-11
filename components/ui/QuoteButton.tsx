"use client";

import type { ReactNode } from "react";
import { useChat } from "@/components/chat/ChatProvider";
import type { Answers } from "@/components/chat/flow";

type Props = {
  children: ReactNode;
  prefill?: Answers;
  className?: string;
};

/** Any button that opens the live chat. For call, WhatsApp and email, use ContactLink. */
export function QuoteButton({ children, prefill, className = "btn btn-teal" }: Props) {
  const openChat = useChat();
  return (
    <button type="button" className={className} onClick={() => openChat(prefill)} aria-haspopup="dialog">
      {children}
    </button>
  );
}
