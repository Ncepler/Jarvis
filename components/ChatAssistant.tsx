"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Role = "user" | "assistant";
type ChatMessage = { role: Role; content: string };
type Limited = null | "visitor" | "site" | "error";

export type ChatAssistantProps = {
  mode: "inline" | "floating";
  siteSlug: string;
  businessName: string;
  /** Header title. Defaults to "{businessName} assistant". */
  title?: string;
  /** Optional — shown in the limit/error copy only when set. */
  phone?: string;
  /** Defaults to the same-origin route; demo sites pass the full vilas.studio URL. */
  apiUrl?: string;
};

const callLine = (phone?: string) => (phone ? ` Call ${phone}.` : "");

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-1" aria-label="Assistant is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-muted"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

// A small blinking caret at the end of the reply bubble while it's still
// streaming in — reinforces that the text arriving word by word is live,
// not a typo. Reduced motion gets a steady caret instead of a blink.
function Caret() {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-current align-middle"
      animate={reduced ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
      transition={reduced ? undefined : { duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
    />
  );
}

type StreamEvent =
  | { type: "chunk"; text: string }
  | { type: "done"; remaining: number }
  | { type: "error"; error: string };

function useChat({ siteSlug, apiUrl = "/api/chat" }: { siteSlug: string; apiUrl?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // pending = waiting on the first chunk (shows the typing dots). streaming
  // = the reply bubble exists and is still growing (the dots have handed
  // off to the text itself arriving word by word).
  const [pending, setPending] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [limited, setLimited] = useState<Limited>(null);
  const [remaining, setRemaining] = useState<number | null>(null);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || pending || streaming || limited) return;
    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next);
    setPending(true);
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteSlug, messages: next }),
      });
      if (res.status === 429) {
        const data = (await res.json().catch(() => ({}))) as { limited?: Limited };
        setLimited(data.limited === "site" ? "site" : "visitor");
        return;
      }
      if (!res.ok || !res.body) {
        setLimited("error");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let started = false;
      let gotError = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          let event: StreamEvent;
          try {
            event = JSON.parse(line) as StreamEvent;
          } catch {
            continue;
          }
          if (event.type === "chunk") {
            if (!started) {
              started = true;
              setPending(false);
              setStreaming(true);
              setMessages((cur) => [...cur, { role: "assistant", content: "" }]);
            }
            setMessages((cur) => {
              const copy = cur.slice();
              const last = copy[copy.length - 1];
              copy[copy.length - 1] = { ...last, content: last.content + event.text };
              return copy;
            });
          } else if (event.type === "done") {
            setRemaining(event.remaining);
          } else if (event.type === "error") {
            gotError = true;
          }
        }
      }

      if (gotError && !started) {
        setLimited("error");
      }
    } catch {
      setLimited("error");
    } finally {
      setPending(false);
      setStreaming(false);
    }
  }

  return { messages, pending, streaming, limited, remaining, send };
}

// iMessage-style bubble: fully rounded, no border, a small round tail
// tucked against the outer bottom corner of the last bubble in a run from
// one sender — not on every bubble, the way Messages groups a back-and-forth.
function Bubble({
  role,
  tail,
  spacing,
  children,
}: {
  role: Role;
  tail: boolean;
  spacing: "none" | "tight" | "loose";
  children: React.ReactNode;
}) {
  const isUser = role === "user";
  const mt = spacing === "none" ? "mt-0" : spacing === "tight" ? "mt-1" : "mt-3";
  return (
    <div
      className={`relative max-w-[75%] px-4 py-2 text-[15px] leading-snug ${mt} ${
        isUser ? "ml-auto rounded-[18px] bg-accent text-surface" : "rounded-[18px] bg-bg text-ink"
      }`}
    >
      {children}
      {tail && (
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 h-2.5 w-2.5 rounded-full ${
            isUser ? "-right-1 bg-accent" : "-left-1 bg-bg"
          }`}
        />
      )}
    </div>
  );
}

function ChatHeader({ title, onClose }: { title: string; onClose?: () => void }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 border-b border-line px-4 py-3.5">
      <span className="h-2 w-2 shrink-0 rounded-full bg-accent-2" aria-hidden="true" />
      <span className="text-sm font-semibold text-ink">{title}</span>
      {/* phones: the sheet covers the launch button, so it closes from here */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="press -my-2.5 -mr-2 ml-auto flex h-11 w-11 items-center justify-center text-ink sm:hidden"
        >
          <span aria-hidden="true">✕</span>
        </button>
      )}
    </div>
  );
}

function ChatBody({
  siteSlug,
  businessName,
  title,
  phone,
  apiUrl,
  panel,
  onClose,
}: ChatAssistantProps & { panel?: boolean; onClose?: () => void }) {
  const { messages, pending, streaming, limited, remaining, send } = useChat({
    siteSlug,
    apiUrl,
  });
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const busy = pending || streaming;

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, pending, streaming]);

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const text = draft;
      setDraft("");
      void send(text);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = draft;
    setDraft("");
    void send(text);
  }

  const lowOnMessages =
    remaining !== null && remaining < 4 && remaining >= 0 && !limited;

  return (
    <div className={`flex flex-col ${panel ? "h-full" : "h-[460px]"} bg-surface`}>
      <ChatHeader title={title ?? `${businessName} assistant`} onClose={onClose} />

      <div
        ref={listRef}
        className="flex-1 overflow-y-auto px-4 py-4"
        aria-live="polite"
      >
        {messages.length === 0 && !limited && (
          <p className="text-sm text-muted">
            Ask us anything about {businessName}.
          </p>
        )}
        {messages.map((m, i) => {
          const grouped = i > 0 && messages[i - 1].role === m.role;
          const tail = i === messages.length - 1 || messages[i + 1].role !== m.role;
          const spacing = i === 0 ? "none" : grouped ? "tight" : "loose";
          const isLive = streaming && i === messages.length - 1 && m.role === "assistant";
          return (
            <Bubble key={i} role={m.role} tail={tail} spacing={spacing}>
              {m.content}
              {isLive && <Caret />}
            </Bubble>
          );
        })}
        {pending && (
          <div className="relative mt-3 max-w-[80%] rounded-[18px] bg-bg px-4 py-2">
            <TypingDots />
            <span aria-hidden="true" className="absolute -bottom-0.5 -left-1 h-2.5 w-2.5 rounded-full bg-bg" />
          </div>
        )}
      </div>

      <div className="border-t border-line px-3 py-3">
        {limited === "visitor" ? (
          <p className="px-1 text-sm text-muted">
            You&rsquo;ve hit today&rsquo;s message limit. Try again tomorrow.{callLine(phone)}
          </p>
        ) : limited === "site" || limited === "error" ? (
          <p className="px-1 text-sm text-muted">Chat is unavailable right now.{callLine(phone)}</p>
        ) : (
          <>
            {lowOnMessages && (
              <p className="mb-2 px-1 text-xs text-muted">
                {remaining} message{remaining === 1 ? "" : "s"} left today.
              </p>
            )}
            <form onSubmit={onSubmit} className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Type a message"
                aria-label="Message"
                className="max-h-24 min-w-0 flex-1 resize-none rounded-3xl border border-line bg-bg px-4 py-2.5 text-sm text-ink outline-none focus-visible:border-ink"
              />
              <button
                type="submit"
                disabled={busy || !draft.trim()}
                aria-label="Send"
                className="press flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-bg disabled:opacity-40"
              >
                <span aria-hidden="true">↑</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function ChatAssistant(props: ChatAssistantProps) {
  if (props.mode === "inline") {
    return (
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-line shadow-sm">
        <ChatBody {...props} panel />
      </div>
    );
  }
  return <FloatingChat {...props} />;
}

function FloatingChat(props: ChatAssistantProps) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => {
        dialogRef.current?.querySelector("textarea")?.focus();
      }, reduced ? 0 : 250);
      return () => clearTimeout(t);
    }
  }, [open, reduced]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="press chat-launch fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-ink text-bg shadow-lg sm:bottom-8 sm:right-8"
      >
        {open ? "✕" : "Chat"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-label={`Chat with ${props.title ?? props.businessName}`}
            className="fixed inset-x-0 bottom-0 z-50 h-[70dvh] w-full overflow-hidden rounded-t-2xl border border-line bg-surface shadow-xl sm:bottom-24 sm:right-8 sm:left-auto sm:h-[520px] sm:w-[380px] sm:rounded-2xl"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: reduced ? 0.15 : 0.3, ease: EASE }}
          >
            <ChatBody {...props} panel onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
