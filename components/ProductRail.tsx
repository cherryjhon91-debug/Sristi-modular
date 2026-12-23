"use client";
import Image from "@/components/Img";
import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, DESKTOP } from "@/lib/gsap";
import { products } from "@/lib/products";
import Swipe from "./Swipe";

/** The product range travels along a rail: driven by scroll on desktop, swiped by hand on phones. */
export default function ProductRail() {
  const ref = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - document.documentElement.clientWidth;
      const move = gsap.to(t, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: ".rail-stage", start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true },
      });
      st.current = move.scrollTrigger!;
      gsap.from(".rail-bar", { scaleX: 0, duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: ref.current, start: "top 55%", once: true } });
      gsap.utils.toArray<HTMLElement>(".rail-img", t).forEach((img) => {
        gsap.fromTo(img, { xPercent: -7 }, { xPercent: 7, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      });
      return () => { st.current = null; };
    });
  }, { scope: ref });

  // Tabbing to a panel that is off screen brings it along the rail.
  const onFocus = (e: React.FocusEvent) => {
    const s = st.current;
    const item = (e.target as HTMLElement).closest("li");
    if (!s || !item || !(e.target as HTMLElement).matches(":focus-visible")) return;
    document.documentElement.scrollLeft = 0;
    ref.current!.querySelector<HTMLElement>(".rail-stage")!.scrollLeft = 0;
    window.scrollTo(0, gsap.utils.clamp(s.start, s.end, s.start + item.offsetLeft - 60));
  };

  return (
    <div ref={ref} onFocus={onFocus}>
      <Swipe><div className="rail-stage lg:relative lg:h-svh lg:min-h-[38rem] lg:overflow-hidden">
        <div aria-hidden="true" className="rail-bar absolute inset-x-0 top-[5.5rem] hidden h-[6px] origin-left bg-ink lg:block" />
        <ul ref={track} data-swipe className="swipe gap-3.5 px-gutter lg:flex lg:h-full lg:w-max lg:flex-row lg:gap-10 lg:pt-[5.5rem]">
          {products.map((p, i) => (
            <li key={p.slug} className={`flex flex-col max-lg:w-[82vw] md:max-lg:w-[44vw] ${i % 3 === 0 ? "lg:w-[64vw]" : i % 3 === 1 ? "lg:w-[46vw]" : "lg:w-[52vw]"}`}>
              <span aria-hidden="true" className="mx-10 hidden justify-between lg:flex">
                <i className="h-5 w-[3px] bg-ink" /><i className="h-5 w-[3px] bg-ink" />
              </span>
              <Link href={`/products/${p.slug}`} tabIndex={-1} aria-hidden="true" data-cursor="Open" className="relative block aspect-[4/5] overflow-hidden border-t-[6px] border-ink bg-mist lg:aspect-auto lg:min-h-0 lg:flex-1 lg:border-t-[3px]">
                <span className="rail-img absolute inset-y-0 -inset-x-[8%]">
                  <Image src={p.images[0].src} alt="" fill sizes="(min-width: 60rem) 74vw, 135vw" className="object-cover" />
                </span>
              </Link>
              <div className="grid gap-x-10 gap-y-3 pt-5 lg:min-h-[10.5rem] lg:grid-cols-[1fr_1.15fr] lg:pb-8">
                <h3 className="title !text-[clamp(1.6rem,2.3vw,2.4rem)]">{p.name}</h3>
                <div>
                  <p className="max-w-[46ch]">{p.summary}</p>
                  <Link href={`/products/${p.slug}`} className="link mt-3 inline-block pt-1 font-medium">Explore {p.short}</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div></Swipe>
    </div>
  );
}
