import Link from "next/link";
import Hang from "@/components/Hang";
export default function NotFound() {
  return (
    <section className="grid min-h-svh content-center gap-10 px-gutter py-40">
      <Hang as="h1" intro className="display-xl" lines={["Empty room"]} />
      <p className="lead max-w-[40ch]">There is no page at this address. It may have moved when we rebuilt the site.</p>
      <div className="flex flex-wrap gap-3"><Link href="/products" className="btn btn-dark">Explore the collection</Link><Link href="/" className="btn btn-line">Go to the homepage</Link></div>
    </section>
  );
}
