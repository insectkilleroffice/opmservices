"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { ChatWidget } from "./ChatWidget";
import type { Answers } from "./flow";

/** `prefill` holds answers already chosen on the page. */
type OpenChat = (prefill?: Answers) => void;

const ChatContext = createContext<OpenChat | null>(null);

export function useChat() {
  const openChat = useContext(ChatContext);
  if (!openChat) throw new Error("useChat must be used inside ChatProvider");
  return openChat;
}

export function ChatProvider({ children }: { children: ReactNode }) {
  /** `id` changes on every request so the widget can react to repeat opens. */
  const [request, setRequest] = useState<{ id: number; prefill?: Answers }>({ id: 0 });
  const openChat = useCallback<OpenChat>((prefill) => setRequest((r) => ({ id: r.id + 1, prefill })), []);

  return (
    <ChatContext.Provider value={openChat}>
      {children}
      <ChatWidget request={request} onOpen={openChat} />
    </ChatContext.Provider>
  );
}
