import Image, { type ImageProps } from "next/image";
import manifest from "@/lib/image-manifest.json";

/** next/image with an instant blurred preview while the photo arrives. */
export default function Img({ src, alt, ...rest }: Omit<ImageProps, "src"> & { src: string }) {
  const photo = manifest[src.replace(/^\/images\/|\.jpg$/g, "") as keyof typeof manifest];
  return <Image src={src} alt={alt} {...(photo ? { placeholder: "blur" as const, blurDataURL: photo.blur } : {})} {...rest} />;
}
