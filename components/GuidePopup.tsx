"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { whatsappHref } from "@/lib/site";

const DISMISSED_KEY = "sparkle-guide-dismissed";
const SUBMITTED_KEY = "sparkle-guide-submitted";
const GUIDE_POPUP_DELAY_MS = 3000;
const GUIDE_URL = process.env.NEXT_PUBLIC_GUIDE_URL?.trim() || "/sparkle-diamond-buying-guide.pdf";
const WHATSAPP_MESSAGE = "Hi, I downloaded the Diamond Buying Guide and would like to know more.";

function readFlag(key: string) {
  try {
    return Boolean(localStorage.getItem(key));
  } catch {
    return false;
  }
}

function writeFlag(key: string) {
  try {
    localStorage.setItem(key, "1");
  } catch {
    // Ignore private-mode storage failures.
  }
}

export function GuidePopup() {
  const titleId = useId();
  const nameId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const forceOpen = new URLSearchParams(window.location.search).get("guide") === "1";
    if (forceOpen) {
      setSubmitted(readFlag(SUBMITTED_KEY));
      setOpen(true);
      return;
    }

    if (readFlag(DISMISSED_KEY) || readFlag(SUBMITTED_KEY)) return;

    const timer = window.setTimeout(() => setOpen(true), GUIDE_POPUP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function openGuide() {
    setSubmitted(readFlag(SUBMITTED_KEY));
    setError("");
    setOpen(true);
  }

  function dismiss() {
    writeFlag(DISMISSED_KEY);
    setOpen(false);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      city: String(data.get("city") || "").trim(),
      source: "guide_popup",
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setError(result?.error || "Unable to send your details. Please try again.");
        return;
      }

      writeFlag(SUBMITTED_KEY);
      trackMetaEvent("Lead", { source: "guide_popup" });
      setSubmitted(true);
    } catch {
      setError("Unable to send your details. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button
        className="guide-float"
        type="button"
        onClick={openGuide}
        aria-label="Open free diamond buying guide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z" />
          <path d="M4 5.5v16" />
          <path d="M8.5 8h7" />
          <path d="M8.5 12h5" />
        </svg>
        <span>Free Guide</span>
      </button>
    );
  }

  return (
    <div className="guide-overlay" onClick={dismiss}>
      <div
        ref={dialogRef}
        className="guide-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="guide-close"
          type="button"
          onClick={dismiss}
          aria-label="Close free guide"
        >
          ×
        </button>
        <p className="eyebrow">Complimentary Guide</p>
        <h2 id={titleId}>Free Diamond Buying Guide</h2>
        {submitted ? (
          <div className="guide-thanks">
            <p>Thank you. Your Diamond Buying Guide is ready.</p>
            {GUIDE_URL ? (
              <a className="btn btn-dark" href={GUIDE_URL} target="_blank" rel="noopener noreferrer">
                Download Guide
              </a>
            ) : null}
            <a
              className="guide-whatsapp"
              href={whatsappHref(WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMetaEvent("Contact", { source: "guide_popup" })}
            >
              Enquire on WhatsApp
            </a>
          </div>
        ) : (
          <>
            <ul className="guide-points">
              <li>Clarity on cut and purity before you choose a diamond.</li>
              <li>Avoid the common buying mistakes that raise cost without improving the piece.</li>
              <li>Private guidance if you want a custom Sparkle design.</li>
            </ul>
            <form className="contact-form guide-form" onSubmit={onSubmit}>
              <div className="guide-fields">
                <div className="guide-field">
                  <label htmlFor={nameId}>Name</label>
                  <input id={nameId} name="name" autoComplete="name" required />
                </div>
                <div className="guide-field">
                  <label htmlFor={`${nameId}-phone`}>Phone</label>
                  <input id={`${nameId}-phone`} name="phone" type="tel" autoComplete="tel" required />
                </div>
                <div className="guide-field">
                  <label htmlFor={`${nameId}-email`}>Email</label>
                  <input id={`${nameId}-email`} name="email" type="email" autoComplete="email" required />
                </div>
                <div className="guide-field">
                  <label htmlFor={`${nameId}-city`}>City</label>
                  <input id={`${nameId}-city`} name="city" autoComplete="address-level2" required />
                </div>
              </div>
              {error ? <p className="guide-error">{error}</p> : null}
              <button className="btn btn-dark" type="submit" disabled={loading}>
                {loading ? "Sending…" : "Get Free Guide"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
