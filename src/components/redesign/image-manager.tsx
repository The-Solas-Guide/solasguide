"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Row = {
  reference: string;
  page: string;
  subject: string;
  aspect: string;
  orientation: string;
  url: string;
  focal: "center" | "top" | "bottom";
};

export function ImageManager({ slots }: { slots: Row[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function upload(slot: string, form: HTMLFormElement) {
    setMessage("");
    const response = await fetch("/api/preview/site-images", { method: "POST", body: new FormData(form) });
    const result = await response.json().catch(() => ({})) as { error?: string };
    setMessage(result.error || (response.ok ? `${slot} updated.` : "The upload failed."));
    if (response.ok) router.refresh();
  }

  async function remove(slot: string) {
    setMessage("");
    const response = await fetch("/api/preview/site-images", {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slot }),
    });
    const result = await response.json().catch(() => ({})) as { error?: string };
    setMessage(result.error || (response.ok ? `${slot} removed.` : "The image could not be removed."));
    if (response.ok) router.refresh();
  }

  return (
    <div style={{ marginTop: "2rem", display: "grid", gap: "2rem" }}>
      {message ? <p role="status">{message}</p> : null}
      {slots.map((slot) => (
        <article key={slot.reference} id={slot.reference} style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
          <h2 className="rd-display" style={{ margin: 0, fontSize: "1.5rem" }}>{slot.reference}</h2>
          <p>{slot.page} · {slot.orientation} · {slot.aspect}</p>
          <p className="rd-body">{slot.subject}</p>
          {slot.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={slot.url} alt="" style={{ width: "min(100%, 28rem)", aspectRatio: slot.aspect.replace(":", " / "), objectFit: "cover", objectPosition: slot.focal === "top" ? "center top" : slot.focal === "bottom" ? "center bottom" : "center", background: "var(--muted)" }} />
          ) : (
            <p className="rd-note">No photograph yet.</p>
          )}
          <form
            style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center", marginTop: "0.75rem" }}
            onSubmit={(event) => {
              event.preventDefault();
              void upload(slot.reference, event.currentTarget);
            }}
          >
            <input type="hidden" name="slot" value={slot.reference} />
            <label>
              <span className="sr-only">Image for {slot.reference}</span>
              <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required />
            </label>
            <label>
              Focal point
              <select name="focal" defaultValue={slot.focal} style={{ marginLeft: "0.4rem", minHeight: "2.75rem" }}>
                <option value="center">Centre</option>
                <option value="top">Top</option>
                <option value="bottom">Bottom</option>
              </select>
            </label>
            <button className="rd-button rd-button-primary" type="submit">{slot.url ? "Replace" : "Upload image"}</button>
            {slot.url ? (
              <button className="rd-button rd-button-secondary" type="button" onClick={() => void remove(slot.reference)}>
                Remove
              </button>
            ) : null}
          </form>
        </article>
      ))}
    </div>
  );
}
