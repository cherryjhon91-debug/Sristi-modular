import type { Metadata } from "next";
import Image from "@/components/Img";
import Link from "next/link";
import Closing from "@/components/Closing";
import Hang from "@/components/Hang";
import Photo from "@/components/Photo";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Modular office furniture",
  description: "Workstations, executive furniture, partitions, conference tables, reception, storage, interiors and custom furniture from Srishti Modular Systems, Secunderabad.",
  alternates: { canonical: "/products" },
};

export default function Products() {
  return (
    <>
      <section className="px-gutter pb-10 pt-32 lg:pb-24 lg:pt-52">
        <Hang as="h1" intro className="display-xl" lines={["The collection"]} />
        <p className="lead mt-7 max-w-[46ch] lg:mt-10">Eight ranges planned to work together. Start with a single desk, or furnish the whole floor.</p>
      </section>
      <ul className="grid gap-1.5 px-1.5 pb-20 md:grid-cols-2 lg:hidden">
        {products.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/products/${p.slug}`} className="on-dark relative block aspect-[5/4] overflow-hidden bg-ink text-white focus-visible:-outline-offset-4">
              <Image src={p.images[0].src} alt="" fill loading={i < 2 ? "eager" : "lazy"} sizes="(min-width: 60rem) 1px, (min-width: 48rem) 60vw, 122vw" className="object-cover" />
              <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(27_42_53/.92),rgb(27_42_53/.05)_70%)]" />
              <span className="absolute inset-x-4 bottom-4 block">
                <span className="title block !text-[1.6rem]">{p.name}</span>
                <span className="mt-1.5 block leading-snug">{p.summary}</span>
                <span className="link mt-2.5 inline-block pt-1 font-medium">Explore {p.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden pb-32 lg:grid lg:gap-40">
        {products.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <section key={p.slug} aria-labelledby={p.slug} className="grid items-end gap-x-12 gap-y-7 lg:grid-cols-12">
              <Link href={`/products/${p.slug}`} tabIndex={-1} aria-hidden="true" data-cursor="Open" className={`block ${flip ? "lg:order-2 lg:col-span-8 lg:col-start-5" : "lg:col-span-8"}`}>
                <Photo src={p.images[0].src} alt="" sizes="(min-width: 60rem) 67vw, 100vw" className="aspect-[4/3] w-full lg:aspect-[16/10]" />
              </Link>
              <div className={`px-gutter lg:col-span-4 ${flip ? "lg:order-1 lg:pr-0" : "lg:pl-0"}`}>
                <h2 id={p.slug} className="title">{p.name}</h2>
                <p className="mt-4 max-w-[44ch]">{p.summary}</p>
                <Link href={`/products/${p.slug}`} className="btn btn-dark mt-7">Explore {p.short}</Link>
              </div>
            </section>
          );
        })}
      </div>
      <Closing />
    </>
  );
}
