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
      messages: messages.map(({ role, content }) => ({ role, content })),
    }),
  });

  if (!response.ok) {
    throw new Error("Chat is unavailable");
  }

  const payload = (await response.json()) as { reply?: string; message?: string; content?: string };
  const reply = payload.reply || payload.message || payload.content;
  if (!reply) throw new Error("Chat reply missing");
  return reply;
}
