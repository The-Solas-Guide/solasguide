"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { SitePage, SitePlacement } from "@/lib/site-images";

type Row = {
  reference: string;
  title: string;
  subject: string;
  aspect: string;
  orientation: string;
  placements: SitePlacement[];
  url: string;
  focal: "center" | "top" | "bottom";
  status: "Uploaded" | "Default hero" | "Placeholder";
};

const pages: SitePage[] = ["Homepage", "Programmes", "Membership", "About"];

function cropLabel(orientation: string, aspect: string) {
  const shape = aspect === "16:7" ? "Wide" : orientation;
  return `${shape} · ${aspect}`;
}

export function ImageManager({ slots }: { slots: Row[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [page, setPage] = useState<"All" | SitePage>("All");

  const visible = useMemo(() => {
    if (page === "All") return slots;
    return slots
      .filter((slot) => slot.placements.some((placement) => placement.page === page))
      .sort((left, right) => {
        const leftOrder = left.placements.find((placement) => placement.page === page)?.order ?? 0;
        const rightOrder = right.placements.find((placement) => placement.page === page)?.order ?? 0;
        return leftOrder - rightOrder;
      });
  }, [page, slots]);

  async function upload(slot: string, form: HTMLFormElement) {
    setMessage("");
    const response = await fetch("/api/preview/site-images", { method: "POST", body: new FormData(form) });
    const result = await response.json().catch(() => ({})) as { error?: string };
    setMessage(result.error || (response.ok ? `IMAGE ${slot} updated.` : "The upload failed."));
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
    setMessage(result.error || (response.ok ? `IMAGE ${slot} removed.` : "The image could not be removed."));
    if (response.ok) router.refresh();
  }

  return (
    <div className="rd-uploader">
      <div className="rd-uploader-filters" role="tablist" aria-label="Filter images by page">
        <button type="button" role="tab" aria-selected={page === "All"} className={page === "All" ? "rd-uploader-filter is-active" : "rd-uploader-filter"} onClick={() => setPage("All")}>
          All ({slots.length})
        </button>
        {pages.map((item) => (
          <button key={item} type="button" role="tab" aria-selected={page === item} className={page === item ? "rd-uploader-filter is-active" : "rd-uploader-filter"} onClick={() => setPage(item)}>
            {item}
          </button>
        ))}
      </div>
      {page !== "All" ? <p className="rd-uploader-order">Shown in page order, top to bottom.</p> : null}
      {message ? <p role="status">{message}</p> : null}
      {visible.map((slot) => (
        <article key={slot.reference} id={slot.reference} className="rd-uploader-card">
          <div className="rd-uploader-head">
            <h2 className="rd-display">IMAGE {slot.reference}</h2>
            <p className="rd-uploader-title">{slot.title}</p>
            <span className="rd-uploader-pill">{slot.status}</span>
          </div>
          <p className="rd-uploader-crop">{cropLabel(slot.orientation, slot.aspect)}</p>
          <p className="rd-body">{slot.subject}</p>
          <p className="rd-uploader-label">Appears on</p>
          <ul className="rd-uploader-places">
            {slot.placements.map((placement) => (
              <li key={`${placement.page}-${placement.section}`}>
                <a href={placement.href} target="_blank" rel="noreferrer">{placement.page}</a>
                {" · "}
                {placement.section}
              </li>
            ))}
          </ul>
          {slot.placements.length > 1 ? (
            <p className="rd-uploader-shared">Uploading here updates both pages.</p>
          ) : null}
          {slot.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={slot.url} alt="" style={{ width: "min(100%, 28rem)", aspectRatio: slot.aspect.replace(":", " / "), objectFit: "cover", objectPosition: slot.focal === "top" ? "center top" : slot.focal === "bottom" ? "center bottom" : "center", background: "var(--muted)" }} />
          ) : (
            <p className="rd-note">No photograph yet.</p>
          )}
          <form
            className="rd-uploader-form"
            onSubmit={(event) => {
              event.preventDefault();
              void upload(slot.reference, event.currentTarget);
            }}
          >
            <input type="hidden" name="slot" value={slot.reference} />
            <label>
              <span className="sr-only">Image for IMAGE {slot.reference}</span>
              <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required />
            </label>
            <label>
              Focal point
              <select name="focal" defaultValue={slot.focal}>
                <option value="center">Centre</option>
                <option value="top">Top</option>
                <option value="bottom">Bottom</option>
              </select>
            </label>
            <button className="rd-button rd-button-primary" type="submit">{slot.status === "Uploaded" ? "Replace" : "Upload image"}</button>
            {slot.status === "Uploaded" ? (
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
