"use client";

import { useState, type FormEvent } from "react";
import { programmeExperienceOptions, type ProgrammeExperience } from "@/lib/enquiries/programme-enquiry";

const choices: { value: ProgrammeExperience; label: string }[] = [
  { value: "leadership-team", label: "Leadership or professional group" },
  { value: "leadership-team", label: "YPO chapter or forum" },
  { value: "leadership-team", label: "Corporate programme" },
  { value: "retreat", label: "Independent retreat" },
  { value: "private-group", label: "Private wellness experience" },
  { value: "hotel-guest", label: "Travel or hospitality collaboration" },
  { value: "other", label: "Other" },
];

export function EnquireForm() {
  const [startedAt] = useState(() => Date.now());
  const [token] = useState(() => crypto.randomUUID());
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const plan = String(form.get("plan") || "").trim();
    const notes = String(form.get("budgetNotes") || "").trim();
    const size = String(form.get("groupSize") || "").trim();
    const dates = [String(form.get("dates") || "").trim(), size && `Group size: ${size}`].filter(Boolean).join(". ");
    const intention = [plan, notes && `Budget notes: ${notes}`].filter(Boolean).join("\n\n");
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
        experience: String(form.get("experience") || ""),
        dates,
        intention,
        consentConfirmed: form.get("consentConfirmed") === "on",
      }),
    });
    const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
    if (!response.ok || !result.ok) {
      setMessage(result.error || "We could not send your enquiry. Please try again.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div role="status">
        <h2 className="rd-display">Thank you for getting in touch.</h2>
        <p>We look forward to learning more about your plans.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: "1rem", maxWidth: "36rem" }}>
      <p role="alert">{message}</p>
      <label className="sr-only">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label>Name<input className="min-h-11 w-full border border-border bg-card px-3" name="fullName" required autoComplete="name" /></label>
      <label>Email address<input className="min-h-11 w-full border border-border bg-card px-3" name="email" type="email" required autoComplete="email" /></label>
      <label>What are you planning?<textarea className="min-h-28 w-full border border-border bg-card px-3 py-2" name="plan" required /></label>
      <label>Organisation or group<input className="min-h-11 w-full border border-border bg-card px-3" name="organisation" /></label>
      <label>Programme type
        <select className="min-h-11 w-full border border-border bg-card px-3" name="experience" required defaultValue="leadership-team">
          {choices.map((choice) => <option key={choice.label} value={choice.value}>{choice.label}</option>)}
        </select>
      </label>
      <label>Approximate dates<input className="min-h-11 w-full border border-border bg-card px-3" name="dates" /></label>
      <label>Group size<input className="min-h-11 w-full border border-border bg-card px-3" name="groupSize" /></label>
      <label>Budget notes, if you want to share them<textarea className="min-h-20 w-full border border-border bg-card px-3 py-2" name="budgetNotes" /></label>
      <label className="flex min-h-11 items-start gap-2"><input name="consentConfirmed" type="checkbox" required /> We may contact you about this enquiry.</label>
      <button className="rd-button rd-button-primary" type="submit">Send enquiry</button>
      <p className="sr-only">{programmeExperienceOptions.length}</p>
    </form>
  );
}
