"use client";

import { useState, type ReactNode } from "react";

export function DetailPanel({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`detail-panel${open ? " is-open" : ""}`}>
      <button
        className="detail-toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <span className="detail-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      <div className="detail-body">{children}</div>
    </div>
  );
}
