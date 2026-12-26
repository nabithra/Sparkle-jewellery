export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

const MOCK_REPLIES: Record<string, string> = {
  "today’s 22k gold rate":
    "Today’s Chennai 22K rate is on the Rates page. I can also help you enquire about a piece on WhatsApp.",
  "bridal enquiry":
    "Bridal pieces are made to order. Share the occasion and the set you have in mind, and the studio will confirm the quote.",
  "custom jewellery":
    "A custom piece can begin with a sketch, a family jewel, or a photograph. Send the reference and the studio will take it from there.",
  "book appointment":
    "Studio visits are by appointment. Continue on WhatsApp or the Contact page and the team will confirm a time.",
};

const SESSION_KEY = "sparkle_webchat_session_id";
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
let sessionId: string | undefined;

function saveSessionId(value: string) {
  sessionId = value;
  try {
    sessionStorage.setItem(SESSION_KEY, value);
  } catch {
    // Keep the ID in memory if the browser blocks storage.
  }
}

function getSessionId(): string | undefined {
  if (sessionId) return sessionId;
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored && UUID_V4.test(stored)) return (sessionId = stored);
  } catch {
    // Storage can be unavailable even in a browser.
  }

  const crypto = globalThis.crypto;
  if (crypto?.randomUUID) {
    saveSessionId(crypto.randomUUID());
  } else if (crypto?.getRandomValues) {
    // randomUUID requires a secure context; getRandomValues works on HTTP too.
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6]! & 0x0f) | 0x40;
    bytes[8] = (bytes[8]! & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    saveSessionId(`${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`);
  }
  // If secure randomness is unavailable, let the server create the ID.
  return sessionId;
}

export async function sendChatMessage(messages: ChatMessage[]): Promise<string> {
  const endpoint = process.env.NEXT_PUBLIC_CHAT_API_URL;
  const last = messages[messages.length - 1];

  if (!endpoint) {
    const key = last?.content.trim().toLowerCase() ?? "";
    return (
      MOCK_REPLIES[key] ||
      "The studio assistant is being connected. Meanwhile, WhatsApp is the fastest way to enquire about a design, today’s rate, or an appointment."
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sessionId: getSessionId(),
      messages: messages.map(({ role, content }) => ({ role, content })),
    }),
  });

  if (!response.ok) {
    throw new Error("Chat is unavailable");
  }

  const payload = (await response.json()) as { reply?: string; message?: string; content?: string; sessionId?: string };
  if (typeof payload.sessionId === "string" && UUID_V4.test(payload.sessionId)) {
    saveSessionId(payload.sessionId);
  }
  const reply = payload.reply || payload.message || payload.content;
  if (!reply) throw new Error("Chat reply missing");
  return reply;
}
