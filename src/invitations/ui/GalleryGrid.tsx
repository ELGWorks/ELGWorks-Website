import Image from "next/image";
import { Zoom } from "./Zoom";

export type GalleryItem = { src: string; width: number; height: number };

// Shapes beyond these (very tall strips, panoramas) are cropped a little instead of stretching the layout.
const MIN_RATIO = 0.6; // width / height
const MAX_RATIO = 2;

/**
 * Two columns that keep every photo's own shape, so nothing is cropped.
 * Each photo goes into whichever column is currently shorter, which keeps the bottoms nearly level.
 */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const cols: { item: GalleryItem; index: number; ratio: number }[][] = [[], []];
  const heights = [0, 0];
  items.forEach((item, index) => {
    const ratio = Math.min(MAX_RATIO, Math.max(MIN_RATIO, item.width / item.height));
    const c = heights[0] <= heights[1] ? 0 : 1;
    cols[c].push({ item, index, ratio });
    heights[c] += 1 / ratio;
  });

  return (
    <div className="flex items-start gap-2">
      {cols.map((col, ci) => (
        <ul key={ci} className="flex min-w-0 flex-1 flex-col gap-2">
          {col.map(({ item, index, ratio }) => (
            <li key={item.src}>
              <Zoom
                label={`Enlarge photo ${index + 1}`}
                style={{ aspectRatio: ratio }}
                className="relative w-full overflow-hidden rounded-[calc(var(--radius)/4)] shadow-md"
                big={
                  <div className="relative h-[80svh] w-full max-w-2xl">
                    <Image src={item.src} alt="" fill sizes="(min-width: 768px) 672px, 100vw" className="object-contain" />
                  </div>
                }
              >
                <Image src={item.src} alt={`Gallery photo ${index + 1}`} fill sizes="(min-width: 768px) 240px, 45vw" className="object-cover" />
              </Zoom>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
