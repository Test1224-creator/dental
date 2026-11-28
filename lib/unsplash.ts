// One place for all Unsplash image URLs.
//
// Images are resized + compressed on Unsplash's CDN (imgix):
//  - `auto=format` serves AVIF to browsers that support it (about 60% smaller
//    than WebP), falling back to WebP/JPEG for the rest.
//  - width/height match the size the image is DISPLAYED at, so no pixels are
//    wasted; `srcSet` adds a 2x version that only high-density screens download.

type Options = {
  /** "faces" keeps faces in frame when cropping (default: centre crop). */
  crop?: "faces";
  /** Zoom into a point: [x 0–1, y 0–1, zoom] — for photos where the face is small. */
  focus?: [number, number, number];
};

function build(
  id: string,
  w: number,
  h: number,
  dpr: 1 | 2,
  { crop, focus }: Options = {},
) {
  const p = new URLSearchParams({
    w: String(w),
    h: String(h),
    fit: "crop",
    auto: "format",
    // 2x images can use lower quality — the extra pixels hide artifacts
    q: dpr === 2 ? "40" : "55",
  });
  if (dpr === 2) p.set("dpr", "2");
  if (focus) {
    p.set("crop", "focalpoint");
    p.set("fp-x", String(focus[0]));
    p.set("fp-y", String(focus[1]));
    p.set("fp-z", String(focus[2]));
  } else if (crop) {
    p.set("crop", crop);
  }
  return `https://images.unsplash.com/photo-${id}?${p.toString()}`;
}

/** `src` + `srcSet` (1x / 2x) for an image displayed at w × h CSS pixels. */
export function unsplash(id: string, w: number, h: number, opts?: Options) {
  return {
    src: build(id, w, h, 1, opts),
    srcSet: `${build(id, w, h, 1, opts)} 1x, ${build(id, w, h, 2, opts)} 2x`,
  };
}
