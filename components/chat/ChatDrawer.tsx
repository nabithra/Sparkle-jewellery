"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { whatsappHref } from "@/lib/site";
import { sendChatMessage, type ChatMessage } from "./transport";

const STARTERS = ["Today’s 22K gold rate", "Bridal enquiry", "Custom jewellery", "Book appointment"];

function stamp() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export function ChatDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello. Ask about a piece, today’s Chennai rate, bridal jewellery, or an appointment.",
      createdAt: stamp(),
    },
  ]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, pending, open]);

  async function submit(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: stamp(),
    };
    const next = [...messages, userMessage];
    setMessages(next);
    setDraft("");
    setPending(true);
    setError("");
    try {
      const reply = await sendChatMessage(next);
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", content: reply, createdAt: stamp() },
      ]);
    } catch {
      setError("The assistant could not reply just now. Continue on WhatsApp and the studio will help.");
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void submit(draft);
  }

  return (
    <aside className={`chat-drawer${open ? " open" : ""}`} aria-hidden={!open} aria-label="Studio assistant">
      <div className="panel-head">
        <strong>Studio assistant</strong>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="chat-starters">
        {STARTERS.map((item) => (
          <button key={item} type="button" onClick={() => void submit(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="chat-log" ref={listRef}>
        {messages.map((message) => (
          <article key={message.id} className={`chat-bubble chat-${message.role}`}>
            <p>{message.content}</p>
            <time>{message.createdAt}</time>
          </article>
        ))}
        {pending ? <p className="note">The studio is typing…</p> : null}
        {error ? (
          <p className="chat-error">
            {error}{" "}
            <a href={whatsappHref("Hello Sparkle Jewellery, I would like to enquire.")}>Open WhatsApp</a>
          </p>
        ) : null}
      </div>
      <form className="chat-form" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="chat-input">
          Message
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask about a piece or today’s rate"
        />
        <button className="btn btn-dark" type="submit" disabled={pending}>
          Send
        </button>
      </form>
    </aside>
  );
}
