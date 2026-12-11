import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../proj3cts.html", import.meta.url), "utf8");

assert.match(html, /href="https:\/\/monitor\.br3\.space"/);
assert.match(html, /href="https:\/\/nodes\.br3\.space"/);
assert.doesNotMatch(html, /beszel\.br3\.space/);

console.log("proj3cts: monitoring link is up to date");
