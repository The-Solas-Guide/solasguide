import type { ImageBrief } from "@/lib/redesign-content";

const aspectRatio: Record<string, string> = {
  "4:5": "4 / 5",
  "4:3": "4 / 3",
  "16:9": "16 / 9",
  "16:7": "16 / 7",
  "5:6": "5 / 6",
  "1:1": "1 / 1",
};

export function ImagePlaceholder({ image }: { image: ImageBrief }) {
  return (
    <figure
      className="rd-placeholder"
      style={{ aspectRatio: aspectRatio[image.aspect] ?? "4 / 3", margin: 0 }}
    >
      <p>
        <strong>{image.reference}</strong>
        {" · "}
        {image.orientation}
        {" · "}
        {image.aspect}
      </p>
      <p>{image.subject}</p>
      <p>Composition: {image.composition}</p>
      <p>Mood: {image.mood}</p>
      <p>Crop: {image.crop}</p>
      <p>{image.authentic}</p>
    </figure>
  );
}
