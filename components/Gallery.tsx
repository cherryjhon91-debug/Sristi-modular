"use client";
import Image from "@/components/Img";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger, MOTION } from "@/lib/gsap";
import { spaces } from "@/lib/projects";
import { getProduct } from "@/lib/products";

const all = spaces.flatMap((s) => s.images.map((img) => ({ ...img, space: s })));
// Row pattern for the photo wall, repeated every seven images.
const span = ["lg:col-span-8", "lg:col-span-4", "lg:col-span-5", "lg:col-span-7", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
const four = ["lg:col-span-8", "lg:col-span-4", "lg:col-span-5", "lg:col-span-7"];

export default function Gallery() {
  const params = useSearchParams();
  const wanted = params.get("type");
  const [type, setType] = useState<string | null>(spaces.some((s) => s.slug === wanted) ? wanted : null);
  const [idx, setIdx] = useState<number | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const filters = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const items = useMemo(() => all.filter((i) => !type || i.space.slug === type), [type]);
  const pattern = type ? four : span;

  const choose = (t: string | null) => {
    if (t === type) return;
    changed.current = true;
    const apply = () => {
      setType(t);
      // Keeps whatever folder the site is served from, such as on GitHub Pages.
      window.history.replaceState(null, "", window.location.pathname + (t ? `?type=${t}` : ""));
    };
    if (!window.matchMedia(MOTION).matches) return apply();
    gsap.to(grid.current, { autoAlpha: 0, duration: 0.15, ease: "none", overwrite: true, onComplete: apply });
  };
  const changed = useRef(false);
  useEffect(() => {
    if (changed.current && window.matchMedia(MOTION).matches && grid.current) {
      gsap.to(grid.current, { autoAlpha: 1, duration: 0.2, overwrite: true });
      gsap.fromTo(grid.current.querySelectorAll(".tile-clip"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power3.inOut", stagger: 0.03, clearProps: "clipPath" });
    }
    if (changed.current) ScrollTrigger.refresh();
    // Keep the chosen filter in view when the row scrolls sideways.
    const row = filters.current;
    const chosen = row?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (row && chosen) row.scrollTo({ left: chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2, behavior: "smooth" });
  }, [type]);

  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const isOpen = idx !== null;
  useEffect(() => {
    const d = dialog.current!;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (isOpen && !d.open) { d.showModal(); lenis?.stop(); }
    if (!isOpen) { if (d.open) d.close(); lenis?.start(); }
    return () => lenis?.start();
  }, [isOpen]);
  useEffect(() => {
    if (idx === null || !window.matchMedia(MOTION).matches || !frame.current) return;
    const t = gsap.fromTo(frame.current.querySelectorAll(".shut"), { scaleX: 1 }, { scaleX: 0, duration: 0.7, ease: "power4.inOut", stagger: 0.05 });
    return () => { t.revert(); };
  }, [idx]);

  const current = idx === null ? null : items[idx];
  return (
    <>
      <div ref={filters} role="group" aria-label="Filter by space" className="swipe sticky top-[var(--head,0px)] z-30 gap-x-6 bg-paper px-gutter py-2 transition-[top] duration-500 ease-rail lg:static lg:flex lg:flex-wrap lg:gap-x-7 lg:gap-y-1 lg:py-0">
        {[{ slug: null, name: "All spaces" }, ...spaces].map((s) => (
          <button key={s.slug ?? "all"} type="button" aria-pressed={type === s.slug} onClick={() => choose(s.slug)} className={`min-h-11 whitespace-nowrap border-t-[3px] pt-2 text-left font-medium transition-colors ${type === s.slug ? "border-ink" : "border-transparent text-slate hover:text-ink"}`}>{s.name}</button>
        ))}
      </div>

      <ul ref={grid} className="mt-3 grid grid-cols-2 gap-1.5 px-1.5 lg:mt-10 lg:grid-cols-12 lg:gap-y-8">
        {items.map((it, i) => (
          <li key={it.space.slug + it.src} className={`${i % 3 === 0 || (i === items.length - 1 && i % 3 === 1) ? "max-lg:col-span-2" : ""} ${pattern[i % pattern.length]}`}>
            <button type="button" onClick={() => setIdx(i)} data-cursor="View" className="group block w-full text-left" aria-label={`Open photo: ${it.alt}`}>
              <span className="tile-clip relative block h-[52vw] overflow-hidden bg-mist lg:h-[min(40vw,42rem)]">
                <Image src={it.src} alt={it.alt} fill preload={i === 0} sizes="(min-width: 60rem) 60vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-rail group-hover:scale-[1.05]" />
              </span>
              <span className="hidden px-3 pt-3 font-medium lg:block">{it.space.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIdx(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        aria-label="Photo viewer"
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-ink text-white"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div
              ref={frame}
              className="relative min-h-0 flex-1 touch-pan-y overflow-hidden"
              onPointerDown={(e) => { swipe.current = e.clientX; }}
              onPointerUp={(e) => { const d = e.clientX - (swipe.current ?? e.clientX); swipe.current = null; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}
            >
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" draggable={false} className="select-none object-cover max-lg:object-contain" />
              {[0, 1, 2, 3, 4, 5].map((n) => <span key={n} aria-hidden="true" className="shut absolute inset-y-0 origin-right scale-x-0 bg-ink" style={{ left: `${n * 16.667}%`, width: "16.8%" }} />)}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 px-gutter pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
              <div aria-live="polite" className="max-w-[60ch]">
                <p className="font-medium">{current.space.name}</p>
                <p className="text-white/80">{current.alt}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
                <span className="mr-4 max-sm:mb-2 max-sm:mr-0 max-sm:basis-full"><Link href={`/products/${current.space.product}`} onClick={() => setIdx(null)} className="link inline-block pt-1">See {getProduct(current.space.product)!.short}</Link></span>
                <button type="button" onClick={() => go(-1)} className="btn btn-line !px-4 max-sm:flex-1">Previous</button>
                <button type="button" onClick={() => go(1)} className="btn btn-line !px-4 max-sm:flex-1">Next</button>
                <button type="button" onClick={() => setIdx(null)} className="btn btn-light !px-4 max-sm:flex-1">Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
