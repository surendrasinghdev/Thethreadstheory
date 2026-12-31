"use client";
import { useState } from "react";
import { wa } from "@/lib/brand";
import { DatePicker } from "./date-picker";
import { Select } from "./select";

export function Booking() {
  const [sent, setSent] = useState<{ name: string; text: string } | null>(null);
  const [dateError, setDateError] = useState("");
  if (sent) return (
    <div role="status" className="bg-white p-6 sm:p-10">
      <h2 className="text-3xl">Almost there, {sent.name}</h2>
      <p className="mt-3 mb-6 text-lg text-smoke">Send your request on WhatsApp and the studio will confirm a time with you.</p>
      <div className="flex flex-wrap gap-3">
        <a className="btn btn-ink" href={wa(sent.text)} target="_blank" rel="noreferrer">Open WhatsApp</a>
        <button className="btn btn-line" onClick={() => setSent(null)}>Change details</button>
      </div>
    </div>
  );
  return (
    <form className="grid gap-5 bg-white p-6 sm:grid-cols-2 sm:p-10" onSubmit={(e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
      if (!f.date) { setDateError("Choose a day for your visit"); return; }
      setSent({ name: f.name.split(" ")[0], text: `Hello, I'd like to book a fitting.\nName: ${f.name}\nPhone: ${f.phone}\nFor: ${f.what}\nPreferred date: ${f.date}${f.note ? `\nNote: ${f.note}` : ""}` });
    }}>
      <h2 className="text-3xl sm:col-span-2">Book a fitting</h2>
      <label className="grid content-start gap-1.5">Your name<input className="field" name="name" autoComplete="name" required /></label>
      <label className="grid content-start gap-1.5">Phone<input className="field" name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+ ]{10,14}" title="A 10-digit mobile number" required /></label>
      <label className="grid content-start gap-1.5">What are we making?<Select className="field pr-11" name="what">{["Suit or tuxedo", "Bandhgala or traditional wear", "Women's formals", "Shirts and trousers", "Something of my own design"].map((o) => <option key={o}>{o}</option>)}</Select></label>
      <DatePicker name="date" label="Preferred date" error={dateError} onPick={() => setDateError("")} />
      <label className="grid content-start gap-1.5 sm:col-span-2">Anything we should know?<textarea className="field py-3" name="note" rows={3} placeholder="The occasion, colours you like, a deadline" /></label>
      <button className="btn btn-ink sm:col-span-2">Continue</button>
    </form>
  );
}
