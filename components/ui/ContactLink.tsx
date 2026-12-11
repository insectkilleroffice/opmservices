import type { ReactNode } from "react";

/** Any link that goes to the call, WhatsApp and email cards. */
export function ContactLink({ children, className = "btn btn-teal" }: { children: ReactNode; className?: string }) {
  return (
    <a href="#quote" className={className}>
      {children}
    </a>
  );
}
