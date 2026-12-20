import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const ROUTES = ["/", "/1", "/2", "/3", "/4", "/5", "/concepts"];

async function prerender() {
  const ssrEntryPath = path.join(ssrDir, "entry-server.js");
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR entry bundle not found at ${ssrEntryPath}`);
  }

  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  const indexPath = path.join(distDir, "index.html");
  const templateHtml = fs.readFileSync(indexPath, "utf8");

  const slot = "<!--app-html-->";
  if (!templateHtml.includes(slot)) {
    throw new Error(`Prerender slot ${slot} not found in ${indexPath}`);
  }

  const today = new Date().toISOString().slice(0, 10);

  for (const route of ROUTES) {
    const appHtml = render(route);
    let html = templateHtml.replace(slot, appHtml);
    html = html.replace(
      /"dateModified":\s*"\d{4}-\d{2}-\d{2}"/,
      `"dateModified": "${today}"`
    );

    const outPath =
      route === "/"
        ? indexPath
        : path.join(distDir, route.slice(1), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf8");
    console.log(
      `[prerender] ${route} -> ${path.relative(rootDir, outPath)} (${appHtml.length.toLocaleString()} bytes)`
    );
  }

  const sitemapPath = path.join(distDir, "sitemap.xml");
  if (fs.existsSync(sitemapPath)) {
    const sitemap = fs
      .readFileSync(sitemapPath, "utf8")
      .replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
    fs.writeFileSync(sitemapPath, sitemap, "utf8");
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
