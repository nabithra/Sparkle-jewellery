"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ChatDrawer = dynamic(() => import("./ChatDrawer").then((mod) => mod.ChatDrawer), {
  ssr: false,
});

export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  function openChat() {
    setReady(true);
    setOpen(true);
  }

  return (
    <>
      <button
        className="chat-float"
        type="button"
        onMouseEnter={() => setReady(true)}
        onFocus={() => setReady(true)}
        onClick={openChat}
        aria-expanded={open}
        aria-label="Open studio assistant"
      >
        Ask Sparkle
      </button>
      {ready ? <ChatDrawer open={open} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
