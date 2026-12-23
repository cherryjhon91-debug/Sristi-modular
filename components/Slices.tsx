import Image from "./Img";

/** One photograph cut into vertical panels that a parent timeline can move independently. */
export default function Slices({ src, n = 5, load }: { src: string; n?: number; load: boolean }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="slice" style={{ left: `${(i * 100) / n}%`, width: `calc(${100 / n}% + 1px)` }}>
          <div className="slice-in w-screen" style={{ left: `calc(${(-i * 100) / n}vw)` }}>
            {load && <Image src={src} alt="" fill sizes="(max-aspect-ratio: 3/2) 75vh, 100vw" loading="eager" className="object-cover" />}
          </div>
        </div>
      ))}
    </>
  );
}
