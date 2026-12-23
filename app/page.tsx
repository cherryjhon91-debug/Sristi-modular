import type { Metadata } from "next";
import Link from "next/link";
import Closing from "@/components/Closing";
import Hang from "@/components/Hang";
import HeroCinema from "@/components/HeroCinema";
import Photo from "@/components/Photo";
import ProductRail from "@/components/ProductRail";
import SpacePanels from "@/components/SpacePanels";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HeroCinema />

      <section className="px-gutter pb-10 pt-20 lg:pb-16 lg:pt-44">
        <div className="grid items-end gap-10 lg:grid-cols-[2fr_1fr]">
          <Hang lines={["Eight ways", "to furnish an office"]} />
          <p className="lead max-w-[36ch]">We design, manufacture and supply modular furniture from Secunderabad, one desk or a whole floor at a time.</p>
        </div>
      </section>
      <ProductRail />

      <section className="pt-20 lg:pt-36">
        <div className="mb-9 lg:mb-14 flex flex-wrap items-end justify-between gap-8 px-gutter">
          <Hang lines={["Rooms worth", "working in"]} />
          <Link href="/projects" className="btn btn-dark">View the gallery</Link>
        </div>
        <div className="px-1.5"><SpacePanels /></div>
      </section>

      <section className="grid items-center gap-x-16 gap-y-12 px-gutter py-20 lg:grid-cols-[1fr_1.1fr] lg:py-44">
        <Photo src="/images/custom-3.jpg" alt="Close view of walnut marquetry and an oiled timber edge" sizes="(min-width: 60rem) 46vw, 100vw" className="aspect-[4/3] max-h-[80svh] lg:aspect-[4/5] w-full" />
        <div>
          <Hang lines={["Designing the future", "of workspaces."]} className="text-[clamp(2.1rem,3.7vw,4rem)]" />
          <p className="lead mt-10 max-w-[44ch]">An office changes more often than the building around it. Modular furniture lets you add a row, move a wall or refresh a finish without starting over.</p>
          <p className="mt-5 max-w-[56ch]">Our design team works from your floor plan and tailors sizes, tiles and storage to the way you work.</p>
          <Link href="/about" className="btn btn-dark mt-9">About Srishti</Link>
        </div>
      </section>

      <Closing />
    </>
  );
}
