import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf-8");

const serverEntryPath = path.join(ssrDir, "entry-server.js");
const { PRERENDER_ROUTES, renderRoute } = await import(
  pathToFileURL(serverEntryPath).href
);

const headPattern = /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/;
if (!headPattern.test(template)) {
  throw new Error("SEO_HEAD markers not found in dist/index.html");
}
if (!template.includes("<!--APP_HTML-->")) {
  throw new Error("APP_HTML marker not found in dist/index.html");
}

for (const route of PRERENDER_ROUTES) {
  const { canonicalPath, appHtml, headHtml } = renderRoute(route);
  const html = template
    .replace(headPattern, headHtml)
    .replace("<!--APP_HTML-->", appHtml);

  const outPath =
    canonicalPath === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, canonicalPath.slice(1), "index.html");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf-8");
  console.log(`Prerendered ${canonicalPath} -> ${path.relative(rootDir, outPath)}`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
