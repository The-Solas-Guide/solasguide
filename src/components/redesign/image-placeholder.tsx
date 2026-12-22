import type { ImageBrief } from "@/lib/redesign-content";

const aspectRatio: Record<string, string> = {
  "4:5": "4 / 5",
  "4:3": "4 / 3",
  "16:9": "16 / 9",
  "16:10": "16 / 10",
  "16:7": "16 / 7",
  "5:6": "5 / 6",
  "1:1": "1 / 1",
};

type PlaceholderImage = ImageBrief & {
  title?: string;
  placeholderTitle?: string;
  placeholderDescription?: string;
  placeholderAspect?: string;
};

export function ImagePlaceholder({ image }: { image: PlaceholderImage }) {
  const title = image.placeholderTitle ?? `IMAGE ${image.reference}${image.title ? ` — ${image.title}` : ""}`;
  const description = image.placeholderDescription ?? image.subject;
  const aspect = image.placeholderAspect ?? `Aspect ratio: ${image.aspect} ${image.orientation.toLowerCase()}. ${image.authentic}`;

  return (
    <figure
      className="rd-placeholder"
      style={{ aspectRatio: aspectRatio[image.aspect] ?? "4 / 3", margin: 0 }}
    >
      <p className="rd-placeholder-title">{title}</p>
      <p>{description}</p>
      <p className="rd-placeholder-meta">{aspect}</p>
    </figure>
  );
}
