import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", ...products.map((p) => `/products/${p.slug}`), "/projects", "/about", "/contact", "/privacy"].map((p) => ({ url: site.url + p }));
}
