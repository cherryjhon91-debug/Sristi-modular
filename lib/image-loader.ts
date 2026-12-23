import manifest from "./image-manifest.json";

/** Points next/image at the files built by scripts/images.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  const name = src.replace(/^\/images\//, "").replace(/\.jpg$/, "");
  const photo = manifest[name as keyof typeof manifest];
  return photo ? `/img/${name}.${photo.hash}-${width}.webp` : src;
}
