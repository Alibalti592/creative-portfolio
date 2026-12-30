// Build-time pre-rendering: renders each page's <App /> to HTML and writes it
// into dist, so the content is there without JavaScript.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const marker = '<div id="root"></div>';
const pages = [
  { html: "dist/index.html", entry: "dist-server/entry-server.js" },
];

for (const page of pages) {
  const { render } = await import(pathToFileURL(`${root}${page.entry}`).href);
  const html = await readFile(`${root}${page.html}`, "utf8");
  if (!html.includes(marker)) throw new Error(`prerender: #root marker not found in ${page.html}`);
  await writeFile(`${root}${page.html}`, html.replace(marker, () => `<div id="root">${render()}</div>`));
  console.log(`prerender: wrote ${page.html}`);
}
await rm(`${root}dist-server`, { recursive: true, force: true });
