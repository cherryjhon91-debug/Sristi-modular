import type { Metadata } from "next";
import Link from "next/link";
import Closing from "@/components/Closing";
import Hang from "@/components/Hang";
import PanelThickness from "@/components/PanelThickness";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "About us",
  description: "Srishti Modular Systems is a manufacturer and supplier of modular office furniture and interiors based on S.D. Road, Secunderabad.",
  alternates: { canonical: "/about" },
};

const work = [
  { title: "Design", text: "Our design team turns a regular office into one planned around your work, starting from your floor plan." },
  { title: "Manufacture", text: "We make modular furniture to our own panel specification, with inbuilt drawers and keyboard trays where you need them." },
  { title: "Tailor", text: "Sizes, tiles and storage are adapted to the room. If a standard piece won't fit, we draw one that will." },
  { title: "Supply", text: "Desks, tables, partitions, storage, seating and accessories come from one place, in matching finishes." },
];

export default function About() {
  return (
    <>
      <section className="on-dark relative h-[80svh] min-h-[30rem] lg:h-svh lg:min-h-[34rem] overflow-hidden bg-ink text-white [--bg:var(--color-ink)]">
        <Photo src="/images/partitions-1.jpg" alt="Bright corridor lined with full-height black-framed glass partitions" priority strips={6} className="!absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(27_42_53/.65),rgb(27_42_53/.25)_30%,rgb(27_42_53/.3)_45%,rgb(27_42_53/.9))]" />
        <div className="absolute inset-x-0 bottom-0 px-gutter pb-[clamp(2.5rem,7vh,5rem)]">
          <Hang as="h1" intro className="display-lg" lines={["Designing the future", "of workspaces."]} />
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-7 px-gutter py-16 lg:grid-cols-2 lg:py-44">
        <p className="title max-w-[20ch] !text-[clamp(1.9rem,3.4vw,3.4rem)]">Srishti Modular Systems makes and supplies modular office furniture from Secunderabad.</p>
        <div className="grid max-w-[58ch] content-start gap-5 text-lg">
          <p>We furnish offices end to end: workstations, partitions, cabins, conference and reception tables, storage, cafeterias and training rooms.</p>
          <p>The idea behind all of it is the module. When a desk, a screen and a cabinet share one system, an office can grow, shrink or rearrange without wasting what it already owns.</p>
          <p>We spend time learning how our clients work and what they like before we suggest anything. The result should look right to you, and stand up to years of daily use.</p>
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-12 px-gutter pb-16 lg:grid-cols-[1.1fr_1fr] lg:pb-44">
        <Photo src="/images/plan.jpg" alt="Pencil drawing of an office floor plan in perspective" sizes="(min-width: 60rem) 50vw, 100vw" className="aspect-[4/3] w-full self-start lg:sticky lg:top-28" />
        <div>
          <h2 className="title mb-7 lg:mb-10">What we do</h2>
          <ul className="grid gap-6 lg:gap-9">
            {work.map((w) => <li key={w.title} className="border-t-[3px] border-ink pt-4"><h3 className="text-2xl font-medium">{w.title}</h3><p className="mt-2 max-w-[48ch] text-lg">{w.text}</p></li>)}
          </ul>
          <Link href="/products" className="btn btn-dark mt-12">Explore the collection</Link>
        </div>
      </section>

      <section className="bg-fog px-gutter py-16 lg:py-36">
        <h2 className="title mb-4 max-w-[22ch]">Inside a Srishti panel</h2>
        <p className="lead mb-12 max-w-[48ch]">Boards on both faces, a metal frame between them and room for cables to run. Pick a thickness to see how it&rsquo;s made.</p>
        <PanelThickness />
      </section>

      <Closing image="/images/reception-3.jpg" alt="Reception lobby with timber ceiling and stone counter" />
    </>
  );
}
