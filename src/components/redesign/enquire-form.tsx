"use client";

import { useState, type FormEvent } from "react";

export function EnquireForm() {
  const [startedAt] = useState(() => Date.now());
  const [token, setToken] = useState(() => crypto.randomUUID());
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [conflict, setConflict] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const plans = String(form.get("plans") || "").trim();
    const dates = String(form.get("dates") || "").trim();
    const size = String(form.get("groupSize") || "").trim();
    const dateLine = [dates, size && `Group size: ${size}`].filter(Boolean).join(". ");
    setSending(true);
    setMessage("");
    setConflict(false);
    const response = await fetch("/api/enquiries/programme", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        submissionToken: token,
        startedAt,
        website: String(form.get("website") || ""),
        fullName: String(form.get("fullName") || ""),
        email: String(form.get("email") || ""),
        organisation: String(form.get("organisation") || ""),
        experience: "other",
        dates: dateLine,
        intention: plans,
        consentConfirmed: form.get("consentConfirmed") === "on",
      }),
    });
    const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
    setSending(false);
    if (!response.ok || !result.ok) {
      setConflict(response.status === 409);
      setMessage(result.error || "We could not send your enquiry. Please try again.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <p role="status">Thank you for getting in touch. We&apos;ll be in touch to discuss your plans.</p>
    );
  }

  return (
    <form aria-label="Programme enquiry" onSubmit={onSubmit} style={{ display: "grid", gap: "1rem", maxWidth: "40rem" }}>
      {message ? <p role="alert">{message}</p> : null}
      <label className="sr-only">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label>
        Name
        <input className="min-h-12 w-full px-3" name="fullName" required autoComplete="name" />
      </label>
      <label>
        Email
        <input className="min-h-12 w-full px-3" name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Tell us about your plans
        <textarea className="min-h-28 w-full px-3 py-2" name="plans" required />
      </label>
      <label>
        Organisation or group <span className="font-normal">(optional)</span>
        <input className="min-h-12 w-full px-3" name="organisation" autoComplete="organization" />
      </label>
      <label>
        Approximate dates <span className="font-normal">(optional)</span>
        <input className="min-h-12 w-full px-3" name="dates" />
      </label>
      <label>
        Group size <span className="font-normal">(optional)</span>
        <input className="min-h-12 w-full px-3" name="groupSize" />
      </label>
      <label className="flex min-h-11 items-start gap-3">
        <input name="consentConfirmed" type="checkbox" required />
        <span>I agree that The Solas Guide may contact me about this enquiry.</span>
      </label>
      <button className="rd-button rd-button-primary" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send enquiry"}
      </button>
      {conflict ? (
        <button
          type="button"
          className="rd-button rd-button-secondary"
          onClick={() => {
            setToken(crypto.randomUUID());
            setConflict(false);
            setMessage("");
          }}
        >
          Start a new enquiry with these details
        </button>
      ) : null}
    </form>
  );
}
