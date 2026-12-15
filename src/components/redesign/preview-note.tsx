import type { ReactNode } from "react";
import { previewImagesAllowed } from "@/lib/site-images";

export function PreviewNote({ children }: { children: ReactNode }) {
  if (!previewImagesAllowed()) return null;
  return <p className="rd-preview-note">Preview note: {children}</p>;
}
