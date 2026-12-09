// Uso: node scripts/stillsmulti.mjs out.png comp:frame comp:frame ...  (16:9, 4 columnas)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
const [outSheet, ...items] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), enableCaching: true });
const browserExecutable = fs.existsSync("/opt/pw-browsers/chromium_headless_shell") ? "/opt/pw-browsers/chromium_headless_shell" : null;
const comps = {};
const files = [];
for (const [i, it] of items.entries()) {
  const [id, f] = it.split(":");
  comps[id] ??= await selectComposition({ serveUrl, id, browserExecutable });
  const output = `/tmp/claude-0/sm-${i}.png`;
  await renderStill({ composition: comps[id], serveUrl, output, frame: Number(f), scale: 0.3, browserExecutable });
  files.push(output);
}
const args = ["-loglevel", "error", "-y"];
files.forEach((f) => args.push("-i", f));
const cols = Math.min(process.env.V ? 8 : 4, files.length);
const [TW, TH] = process.env.V ? [324, 576] : [576, 324];
const layout = files.map((_, i) => `${(i % cols) * TW}_${Math.floor(i / cols) * TH}`).join("|");
args.push("-filter_complex", files.length === 1 ? "[0:v]copy" : files.map((_, i) => `[${i}:v]`).join("") + `xstack=inputs=${files.length}:layout=${layout}:fill=black`, outSheet);
execFileSync("ffmpeg", args);
fs.rmSync(serveUrl, { recursive: true, force: true });
console.log("ok", outSheet);
