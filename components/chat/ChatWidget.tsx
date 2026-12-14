"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { GREETING, STEPS, whatsappUrl, type Answers, type Step } from "./flow";

type Props = {
  request: { id: number; prefill?: Answers };
  onOpen: () => void;
};

type Chat = {
  answers: Answers;
  /** Index of the question being asked. Equal to the step count on the summary. */
  cursor: number;
  /** Set while changing one answer from the summary. */
  returning: boolean;
};

const START: Chat = { answers: {}, cursor: 0, returning: false };

export function ChatWidget({ request, onOpen }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [chat, setChat] = useState(START);
  const [editing, setEditing] = useState(false);
  /** The step whose typing animation has finished. */
  const [typed, setTyped] = useState("");
  const [open, setOpen] = useState(false);
  const [seenRequest, setSeenRequest] = useState(0);

  // Apply a new open request during render, so the chat never flashes stale state.
  if (request.id !== seenRequest) {
    setSeenRequest(request.id);
    setOpen(true);
    if (request.prefill) setChat({ ...chat, answers: { ...chat.answers, ...request.prefill } });
  }

  const covering = useCoversContent();
  const { answers, cursor } = chat;
  const step: Step | undefined = STEPS[cursor];
  const stepKey = `${cursor}:${step?.id ?? "summary"}`;
  const ready = typed === stepKey;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || ready) return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 550;
    const timer = setTimeout(() => setTyped(stepKey), delay);
    return () => clearTimeout(timer);
  }, [open, ready, stepKey]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [open, ready, stepKey, editing]);

  function answer(value: string) {
    if (!step) return;
    setChat({
      answers: { ...answers, [step.id]: value },
      cursor: chat.returning ? STEPS.length : cursor + 1,
      returning: false,
    });
  }

  function jumpTo(index: number) {
    setEditing(false);
    setChat({ answers, cursor: index, returning: true });
  }

  function back() {
    setEditing(false);
    setChat({ answers, cursor: Math.max(0, cursor - 1), returning: false });
  }

  function restart() {
    setEditing(false);
    setTyped("");
    setChat(START);
  }

  const headerButton =
    "grid size-10 place-items-center rounded-full text-white hover:bg-white/15 disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <>
      <button
        type="button"
        onClick={() => onOpen()}
        className={`fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full border-2 border-white/80 bg-ink text-white shadow-xl shadow-ink/30 transition hover:-translate-y-0.5 hover:bg-teal sm:right-6 sm:bottom-6 ${covering ? "invisible" : ""}`}
        aria-haspopup="dialog"
        aria-label="Chat with us"
        title="Chat with us"
      >
        <Icon name="chat" className="size-7" />
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-label="Quote chat"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-mist p-0 text-body backdrop:bg-ink/50 open:flex open:flex-col sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-3xl sm:shadow-2xl"
      >
        <header className="flex items-center gap-2 bg-ink px-3 py-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
            <Image src="/images/brand/logo-mark.png" alt="" width={345} height={349} sizes="32px" className="size-8 w-auto" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold leading-tight text-white">Onyx Quote Chat</p>
            <p className="truncate text-sm text-white/70">Three quick questions</p>
          </div>
          <button type="button" className={headerButton} onClick={back} disabled={cursor === 0} aria-label="Back">
            <Icon name="back" />
          </button>
          <button type="button" className={headerButton} onClick={restart} aria-label="Restart">
            <Icon name="restart" />
          </button>
          <button type="button" className={headerButton} onClick={() => setOpen(false)} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>

        <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
          <Bubble>{GREETING}</Bubble>
          {STEPS.slice(0, cursor).map((s) => (
            <div key={s.id} className="space-y-3">
              <Bubble>{s.question}</Bubble>
              <Bubble mine>{answers[s.id]}</Bubble>
            </div>
          ))}
          {!ready ? (
            <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-4" role="status" aria-label="Typing">
              {[0, 150, 300].map((d) => (
                <span key={d} className="size-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          ) : step ? (
            <Bubble>{step.question}</Bubble>
          ) : (
            <>
              <Bubble>Here is your request. Check it, then send it to us on WhatsApp.</Bubble>
              <dl className="divide-y divide-tint rounded-2xl bg-white px-4">
                {STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-start gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted">{s.label}</dt>
                      <dd className="break-words">{answers[s.id]}</dd>
                    </div>
                    {editing && (
                      <button
                        type="button"
                        onClick={() => jumpTo(i)}
                        aria-label={`Edit ${s.label}`}
                        className="font-bold text-teal-dark underline underline-offset-4"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>

        <div className="border-t border-tint bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {step ? (
            <Answer key={stepKey} step={step} value={answers[step.id]} disabled={!ready} onAnswer={answer} />
          ) : (
            <div className="grid grid-cols-[auto_1fr] gap-2">
              <button type="button" className="btn btn-outline" onClick={() => setEditing((e) => !e)}>
                {editing ? "Done" : "Edit"}
              </button>
              <a className="btn btn-teal" href={whatsappUrl(answers)} target="_blank" rel="noopener noreferrer">
                <Icon name="send" />
                Send on WhatsApp
              </a>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

/** True while the floating button would sit on top of a [data-keep-clear] card. */
function useCoversContent() {
  const [covers, setCovers] = useState(false);

  useEffect(() => {
    const check = () => {
      const card = document.querySelector("[data-keep-clear]")?.getBoundingClientRect();
      // The button takes up roughly the bottom and rightmost 80px.
      setCovers(
        Boolean(card?.width) &&
          card!.bottom > window.innerHeight - 80 &&
          card!.top < window.innerHeight - 24 &&
          card!.right > window.innerWidth - 80,
      );
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return covers;
}

function Bubble({ mine, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <p
      className={`w-fit max-w-[85%] animate-rise break-words rounded-2xl px-4 py-2.5 ${
        mine ? "ml-auto rounded-br-md bg-teal text-white" : "rounded-bl-md bg-white"
      }`}
    >
      {children}
    </p>
  );
}

type AnswerProps = {
  step: Step;
  value: string | undefined;
  disabled: boolean;
  onAnswer: (value: string) => void;
};

/** The text box for one question. Remounted for each step. */
function Answer({ step, value, disabled, onAnswer }: AnswerProps) {
  const [text, setText] = useState(value ?? "");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus only with a mouse, so phones do not open the keyboard unasked.
    if (!disabled && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [disabled]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (disabled) return;
    if (text.trim()) onAnswer(text.trim());
    else setError("Please type an answer.");
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
          }}
          disabled={disabled}
          maxLength={step.maxLength}
          autoComplete={step.autoComplete}
          placeholder={step.placeholder}
          aria-label={step.question}
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-full border-2 border-tint bg-white px-4 py-2.5 text-base outline-none focus:border-teal"
        />
        <button type="submit" disabled={disabled} className="btn btn-teal px-4" aria-label="Send answer">
          <Icon name="send" />
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm font-bold text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
