import { readFile } from "node:fs/promises";

// This is the public proof-of-ownership file already served by the site.
const origin = "https://www.keytogta.ca";
const proofFile = "67249250c51fea70f1432b30024258c0.txt";
const key = (await readFile(new URL(`../public/${proofFile}`, import.meta.url), "utf8")).trim();
const keyLocation = `${origin}/${proofFile}`;
const [flag, ...paths] = process.argv.slice(2);
if (!["--dry-run", "--submit"].includes(flag) || paths.length === 0) {
  throw new Error("Usage: node scripts/indexnow.mjs --dry-run|--submit /changed-path [...]");
}

async function get(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

const sitemap = await get(`${origin}/sitemap.xml`);
const listed = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]));
const urlList = [...new Set(paths.map((path) => {
  if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(path)) throw new Error(`Expected a canonical site path: ${path}`);
  const url = origin + path;
  if (!listed.has(url)) throw new Error(`URL not found in the live sitemap: ${url}`);
  return url;
}))];
if (await get(keyLocation).then((value) => value.trim()) !== key) {
  throw new Error("Live IndexNow ownership file did not match the repository file.");
}
console.log(urlList.join("\n"));
if (flag === "--submit") {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    redirect: "error",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(15000),
  });
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow rejected the batch: HTTP ${response.status}`);
  }
  console.log(`IndexNow received ${urlList.length} URLs (HTTP ${response.status}). Indexing is separate.`);
} else {
  console.log("Dry run only. No URLs were sent.");
}
