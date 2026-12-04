import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), enableCaching: true });
const browserExecutable = fs.existsSync("/opt/pw-browsers/chromium_headless_shell") ? "/opt/pw-browsers/chromium_headless_shell" : null;
for (let i = 1; i <= 13; i++) {
  const composition = await selectComposition({ serveUrl, id: `PortadaTWD2c${i}`, browserExecutable });
  await renderStill({ composition, serveUrl, output: `out/twd2/miniaturas/portada-cap${i}.png`, frame: 0, browserExecutable });
}
console.log("ok");
