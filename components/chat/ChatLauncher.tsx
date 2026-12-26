"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ChatDrawer = dynamic(() => import("./ChatDrawer").then((mod) => mod.ChatDrawer), {
  ssr: false,
});

export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  function toggleChat() {
    setReady(true);
    setOpen((current) => !current);
  }

  return (
    <>
      <button
        className="chat-float"
        type="button"
        onMouseEnter={() => setReady(true)}
        onFocus={() => setReady(true)}
        onClick={toggleChat}
        aria-expanded={open}
        aria-label={open ? "Close studio assistant" : "Open studio assistant"}
      >
        Ask Sparkle
      </button>
      {ready ? <ChatDrawer open={open} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
