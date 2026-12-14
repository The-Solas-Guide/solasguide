import { previewImagesAllowed, removeSiteImage, saveSiteImage, type Focal } from "@/lib/site-images";

export const runtime = "nodejs";

function refused() {
  return Response.json({ error: "Image uploads are not available on the production site." }, { status: 404 });
}

export async function POST(request: Request) {
  if (!previewImagesAllowed()) return refused();
  const form = await request.formData();
  const slot = String(form.get("slot") || "");
  const focalValue = String(form.get("focal") || "center");
  const focal: Focal = focalValue === "top" || focalValue === "bottom" ? focalValue : "center";
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "Choose an image." }, { status: 400 });
  const result = await saveSiteImage(slot, file, focal);
  if ("error" in result && result.error) return Response.json({ error: result.error }, { status: 400 });
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!previewImagesAllowed()) return refused();
  const body = await request.json().catch(() => null) as { slot?: string } | null;
  const result = await removeSiteImage(String(body?.slot || ""));
  if ("error" in result && result.error) return Response.json({ error: result.error }, { status: 400 });
  return Response.json({ ok: true });
}
