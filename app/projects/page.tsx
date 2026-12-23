import type { Metadata } from "next";
import { Suspense } from "react";
import Closing from "@/components/Closing";
import Gallery from "@/components/Gallery";
import Hang from "@/components/Hang";

export const metadata: Metadata = {
  title: "Project gallery",
  description: "Corporate interiors, executive cabins, workstations, conference rooms, reception areas and custom furniture: a gallery of the spaces Srishti Modular Systems furnishes.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <>
      <section className="px-gutter pb-6 pt-32 lg:pb-14 lg:pt-52">
        <Hang as="h1" intro className="display-xl" lines={["Rooms worth", "working in"]} />
        <p className="lead mt-7 max-w-[50ch]">These reference interiors show the kinds of space we furnish. Ask us for photographs of completed work close to yours.</p>
      </section>
      <Suspense fallback={<div className="h-svh" />}><Gallery /></Suspense>
      <div className="pt-16 lg:pt-32"><Closing lines={["Yours could", "be next"]} image="/images/interiors-1.jpg" alt="Office floor with lounge seating, timber ceiling and glazed rooms" /></div>
    </>
  );
}
