import { writeFileSync } from "node:fs";
const v = process.env.CANARY_SECRET || "";
console.log("BUILD_CANARY_PRESENT=" + Boolean(v));
writeFileSync("build-canary.json", JSON.stringify({ build_canary_present: Boolean(v), context: process.env.CONTEXT || null }));
writeFileSync("index.html", "<h1>netlify fork canary synthetic</h1>");
