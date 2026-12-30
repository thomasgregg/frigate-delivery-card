import { readFileSync } from "node:fs";

const tag = process.argv[2];
if (!/^v\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(tag)) {
  throw new Error("Specify a release tag, for example v1.29.0");
}

const file = new URL("../docs/releases/" + tag + ".md", import.meta.url);
const source = readFileSync(file, "utf8").trim();
const match = /^# ([^\n]+)\n\n([\s\S]+)$/.exec(source);
if (!match) throw new Error("Start with a title, a blank line and the release notes.");

const [, name, notes] = match;
const visible = source.replace(/\]\(https:\/\/[^)]+\)/g, "]");
if (/\bv?\d+\.\d+\.\d+\b/i.test(visible)) {
  throw new Error("GitHub already displays the version in the release tag.");
}
if (/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]|:[a-z0-9_+-]+:/iu.test(visible)) {
  throw new Error("The shared GitHub star request supplies the only emoji.");
}

const footer = "**Enjoying Frigate Delivery Card?**\n\n[⭐ **Give it a star on GitHub**](https://github.com/thomasgregg/frigate-delivery-card) — it helps other Home Assistant users discover the card and supports its continued development.";
const body = notes + "\n\n---\n\n" + footer;
console.log(JSON.stringify({ name, body }));
