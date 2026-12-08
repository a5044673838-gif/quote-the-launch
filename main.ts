// Entry for "Quote the Launch: Most Engaging Post Wins" (make.fun).
// The entry itself is an X promo post for the make.fun launch, carrying a
// picture made for this bounty and promoting the sponsor's launch. The
// post's address lives in POST.json at the repository root, and this program
// copies that file into the output directory so the grader can read it.
// Standard library only; no network, no clock, no files outside the repo,
// so two runs write byte-identical output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  const destination = join(outputDir, "POST.json");
  copyFileSync(join(botDir, "POST.json"), destination);

  // The copied file must be a JSON object naming the post's address.
  const parsed: unknown = JSON.parse(readFileSync(destination, "utf8"));
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    typeof (parsed as { url?: unknown }).url !== "string"
  ) {
    throw new Error("POST.json must contain a string \"url\" field");
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`failed to copy POST.json: ${message}`);
  process.exit(1);
}
