import type { Couple } from "../types";
import { publicImageDims } from "../imageSize";
import { GalleryGrid } from "../ui/GalleryGrid";
import { Heading, Panel } from "../ui/parts";

export async function Gallery({ couple: c }: { couple: Couple }) {
  if (!c.gallery?.length) return null;
  // Read each photo's real shape while the page builds; fall back to landscape 3:2 if it can't be read.
  const items = await Promise.all(
    c.gallery.map(async (src) => ({ src, ...((await publicImageDims(src)) ?? { width: 3, height: 2 }) })),
  );
  return (
    <Panel frame="gallery-frame">
      <Heading title="Gallery" sub="Captured moments" />
      <GalleryGrid items={items} />
    </Panel>
  );
}