// Writes the finished public pages into dist/public, so search engines and other readers that
// don't run JavaScript get the real text. The app replaces it as soon as it starts.
// Run after copy-404.mjs, so the "not found" page keeps the empty shell.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const site = "https://www.mymultilingualfamily.com/";
const pages = [
  { path: "" },
  { path: "credits/", title: "About & Credits | My Multilingual Family", description: "Who created My Multilingual Family, and how the guide may be used and shared." },
  { path: "references/", title: "References | My Multilingual Family", description: "The WIDA documents and language acquisition research behind My Multilingual Family." },
];
const escape = (text) => text.replaceAll("&", "&amp;");
const output = new URL("../dist/public/", import.meta.url);
const template = await readFile(new URL("index.html", output), "utf8");
const root = '<div id="root"></div>';
if (!template.includes(root)) throw new Error("index.html has no empty #root to fill");

// The router reads the address while it renders; this stands in for a visit to each page.
globalThis.location = { pathname: "/", search: "", hash: "" };
const { default: App } = await import("../.prerender/App.js");
const base = (process.env.BASE_PATH ?? "/").replace(/\/?$/, "/");
for (const { path, title, description } of pages) {
  globalThis.location.pathname = base + path;
  const html = renderToString(createElement(App));
  if (!html.includes("<h1")) throw new Error(`The prerendered page /${path} has no heading`);
  let page = template.replace(root, () => `<div id="root">${html}</div>`);
  if (path) {
    page = page
      .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(title)}`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, `$1${escape(description)}`)
      .replace(`<link rel="canonical" href="${site}"`, `<link rel="canonical" href="${site}${path}"`)
      .replace(`<meta property="og:url" content="${site}"`, `<meta property="og:url" content="${site}${path}"`);
  }
  await mkdir(new URL(path || ".", output), { recursive: true });
  await writeFile(new URL(`${path}index.html`, output), page);
}
await rm(new URL("../.prerender", import.meta.url), { recursive: true });
console.log(`Prerendered ${pages.length} pages.`);
