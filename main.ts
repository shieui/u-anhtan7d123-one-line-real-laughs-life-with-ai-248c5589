import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Escalation structure: two ordinary delegations, then one step too far.
const delegations = ["schedules my naps", "drafts my excuses", "apologises to my houseplants"];
const oneStepTooFar = "still asks if I want it to do the sleeping too";

const joke = `My AI assistant now ${delegations.join(", ")}, and ${oneStepTooFar}.`;
const length = [...joke].length;
if (length > 140) throw new Error(`joke is ${length} chars, cap is 140`);

const destinations = ["/output/entry.txt", "./entry.txt"];
let saved = false;
for (const destination of destinations) {
  try {
    if (destination.startsWith("/output")) mkdirSync("/output", { recursive: true });
    writeFileSync(destination, joke + "\n", "utf8");
    chmodSync(destination, 0o644);
    saved = true;
    break;
  } catch {
    continue;
  }
}
if (!saved) process.exitCode = 1;
console.log(`${joke} (${length}/140)`);
