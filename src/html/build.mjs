import esbuild from "esbuild";
import { readdirSync, statSync } from "fs";
import { join, extname } from "path";

const SRC = "src/Resources";
const OUT = "public/theme/js";

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      yield* walk(full);
    } else if (extname(entry) === ".ts") {
      yield full;
    }
  }
}

const entryPoints = [];
try {
  entryPoints.push(...walk(SRC));
} catch {}

const watch = process.argv.includes("--watch");

if (entryPoints.length === 0) {
  console.log("No TypeScript files found in", SRC);
  process.exit(0);
}

const ctx = await esbuild.context({
  entryPoints,
  outdir: OUT,
  bundle: false,
  format: "iife",
  target: "es2020",
  sourcemap: true,
  logLevel: "info",
});

if (watch) {
  await ctx.watch();
  console.log("Watching for changes...");
} else {
  await ctx.rebuild();
  await ctx.dispose();
  console.log("Build complete.");
}
