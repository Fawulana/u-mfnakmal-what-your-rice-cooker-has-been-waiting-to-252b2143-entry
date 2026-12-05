// SPDX-License-Identifier: MIT
// What Your Rice Cooker Has Been Waiting to Say
// A single line, written in the voice of the household's longest-serving,
// never-thanked appliance, to /output/entry.txt. Deterministic, offline,
// stdlib only. No network, no environment input, no trailing newline.
// The line stays inside the gate: 1-140 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fourteen years, one button, no days off. The one time the rice came out mushy, you measured the water with your feelings.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // /output may be read-only in some sandboxes; exit 0 either way.
}
