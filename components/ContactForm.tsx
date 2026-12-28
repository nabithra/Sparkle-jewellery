"use client";

import { FormEvent } from "react";
import { whatsappHref } from "@/lib/site";

export function ContactForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Sparkle Jewellery,",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Interest: ${data.get("interest")}`,
      `${data.get("message")}`,
    ].join("\n");
    window.open(whatsappHref(message), "_blank", "noopener");
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" required />
      <label htmlFor="phone">Phone</label>
      <input id="phone" name="phone" required />
      <label htmlFor="interest">Interest</label>
      <select id="interest" name="interest" defaultValue="Bridal jewellery">
        <option>Bridal jewellery</option>
        <option>Diamond jewellery</option>
        <option>Gold jewellery</option>
        <option>Custom design</option>
        <option>Today’s rate</option>
        <option>Appointment</option>
        <option>NRI / Family video call</option>
      </select>
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows={4} placeholder="Tell us the piece, occasion, or appointment time." />
      <button className="btn btn-dark" type="submit">
        Continue on WhatsApp
      </button>
    </form>
  );
}
