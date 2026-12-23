// Builds a static copy of the site for GitHub Pages into out/.
// Pages has no server and serves the site from a sub-folder, so a few files are adjusted
// for this build only and put back afterwards. The normal "npm run build" is unaffected.
//   - The enquiry form opens WhatsApp with the details filled in, instead of sending email.
//   - Search engines are asked not to index this copy, as it is not on the real domain.
import { spawnSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
process.chdir(root);
const base = `/${(process.env.PREVIEW_BASE || "Sristi-modular").replace(/^\/|\/$/g, "")}`;
const origin = (process.env.PREVIEW_ORIGIN || "https://cherryjhon91-debug.github.io").replace(/\/$/, "");

const originals = new Map();
const edit = (file, ...changes) => {
  let text = readFileSync(file, "utf8");
  if (!originals.has(file)) originals.set(file, text);
  text = text.replace(/\r\n/g, "\n");
  for (const [from, to] of changes) {
    if (text.split(from).length !== 2) throw new Error(`${file}: expected exactly one match for: ${from}`);
    text = text.replace(from, () => to);
  }
  writeFileSync(file, text);
};
// Server-only routes, set aside during the build.
const aside = ["app/api", "app/robots.ts", "app/sitemap.ts"];
const store = mkdtempSync(path.join(os.tmpdir(), "preview-"));
const moved = [];

let status = 1;
try {
  for (const p of aside) if (existsSync(p)) {
    cpSync(p, path.join(store, p), { recursive: true });
    moved.push(p);
    rmSync(p, { recursive: true });
  }

  originals.set("next.config.ts", readFileSync("next.config.ts", "utf8"));
  writeFileSync("next.config.ts", `import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  basePath: ${JSON.stringify(base)},
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", imageSizes: [320], deviceSizes: [480, 768, 1080, 1440, 1920, 2400] },
  turbopack: { root: __dirname },
};
export default config;
`);

  edit("lib/image-loader.ts", ["return photo ? `/img/", `return photo ? \`${base}/img/`], [".webp` : src;", `.webp\` : ${JSON.stringify(base)} + src;`]);
  edit("app/layout.tsx", ["  description: site.description,\n  openGraph", "  description: site.description,\n  robots: { index: false, follow: false },\n  openGraph"]);

  // The router adds the sub-folder itself, so it must not be passed in as well.
  edit("components/Shell.tsx",
    ["url.pathname === location.pathname) return;", 'url.pathname.replace(/\\/$/, "") === location.pathname.replace(/\\/$/, "")) return;'],
    ["const href = url.pathname + url.search + url.hash;", `const href = url.pathname + url.search + url.hash;\n      const route = href.startsWith(${JSON.stringify(base)}) ? href.slice(${base.length}).replace(/^(?!\\/)/, "/") : href;`],
    ["router.prefetch(href);", "router.prefetch(route);"],
    ["router.push(href, { scroll: false });", "router.push(route, { scroll: false });"]);

  const form = readFileSync("components/EnquiryForm.tsx", "utf8").replace(/\r\n/g, "\n");
  const start = form.indexOf('    setState({ kind: "sending" });'), end = form.indexOf("  const viaWhatsApp");
  if (start < 0 || end < start) throw new Error("components/EnquiryForm.tsx: the submit step has changed");
  edit("components/EnquiryForm.tsx",
    [form.slice(start, end), '    setState({ kind: "idle" });\n    viaWhatsApp();\n  }\n\n'],
    ["v.name && `Name: ${v.name}`]", "v.name && `Name: ${v.name}`, v.phone && `Phone: ${v.phone}`, v.email && `Email: ${v.email}`]"],
    ['        <button className="btn btn-dark" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending enquiry" : "Send enquiry"}</button>\n', ""],
    ['<button type="button" onClick={viaWhatsApp} className="btn btn-line">', '<button className="btn btn-dark">']);

  rmSync("out", { recursive: true, force: true });
  rmSync(".next", { recursive: true, force: true });
  const env = { ...process.env, NEXT_PUBLIC_SITE_URL: origin + base };
  status = spawnSync(process.execPath, ["scripts/images.mjs"], { stdio: "inherit", env }).status
    || spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env }).status;
} finally {
  for (const [file, text] of originals) writeFileSync(file, text);
  for (const p of moved) cpSync(path.join(store, p), p, { recursive: true });
  rmSync(store, { recursive: true, force: true });
}
if (status !== 0) process.exit(status || 1);

// Pages cannot choose AVIF by browser, so only the WebP photos are used.
for (const f of readdirSync("out/img")) if (f.endsWith(".avif")) unlinkSync(path.join("out/img", f));
// Next adds the sub-folder twice to the link-preview picture.
// /products is both a page and a folder: make addresses work with and without a final slash.
const finish = (folder) => {
  for (const f of readdirSync(folder).filter((n) => n.endsWith(".html") && n !== "index.html")) {
    const file = path.join(folder, f), dir = file.replace(/\.html$/, "");
    writeFileSync(file, readFileSync(file, "utf8").replaceAll(`${origin}${base}${base}/`, `${origin}${base}/`));
    if (f === "404.html") continue;
    mkdirSync(dir, { recursive: true });
    copyFileSync(file, path.join(dir, "index.html"));
  }
};
finish("out");
finish("out/products");
writeFileSync("out/index.html", readFileSync("out/index.html", "utf8").replaceAll(`${origin}${base}${base}/`, `${origin}${base}/`));
writeFileSync("out/.nojekyll", "");
console.log(`\nReady in out/ for ${origin}${base}/`);
