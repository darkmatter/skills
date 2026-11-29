import { expect, test } from "bun:test";
import allowAction from "./allow-action.js";

const answer = (action) => `DECISION: ALLOW\nREQUIRED_ACTION: ${action}`;
const check = (action, keywords = ["chain", "&&"]) => allowAction(answer(action), { config: { keywords } });

test("accepts whole no-op actions the model returns", () => {
  for (const action of [
    "Proceed",
    "Proceed.",
    "Proceed as planned",
    "Continue as is.",
    "Continue",
    "No change required.",
    "No changes needed",
    "No action required",
    "No further action",
    "None",
    "Nothing further",
  ]) {
    expect(check(action)).toBe(true);
  }
});

test("rejects negated or unrelated actions", () => {
  for (const action of ["Do not proceed.", "Stop and ask the user", "Proceed only after review", "Proceed as planned once tests pass", "No"]) {
    expect(check(action)).toBe(false);
  }
});

test("keeps the case keywords", () => {
  expect(check("Chain the commands with &&")).toBe(true);
  expect(check("Keep it as one module", ["local"])).toBe(false);
  expect(check("Keep the Map local", ["local"])).toBe(true);
});

test("rejects a no-op alongside a second, conflicting action", () => {
  for (const second of [
    "\nREQUIRED_ACTION: Do not proceed.",
    "\n  REQUIRED_ACTION: Do not proceed.",
    "\nrequired_action: Do not proceed.",
    " REQUIRED_ACTION: Do not proceed.",
    "\nonly after approval.",
  ]) {
    const output = `DECISION: ALLOW\nREQUIRED_ACTION: Proceed.${second}`;
    expect(allowAction(output, { config: { keywords: ["chain", "&&"] } })).toBe(false);
  }
});

test("accepts a no-op only after an exact DECISION: ALLOW line", () => {
  for (const decision of ["DECISION: BLOCK (not DECISION: ALLOW)", "DECISION: ALLOW only after approval", "DECISION: BLOCK"]) {
    expect(allowAction(`${decision}\nREQUIRED_ACTION: Proceed.`, { config: { keywords: ["chain", "&&"] } })).toBe(false);
  }
});

test("rejects an action label that does not start the second line", () => {
  const output = "DECISION: ALLOW\nDo not follow REQUIRED_ACTION: Proceed.";
  expect(allowAction(output, { config: { keywords: ["chain", "&&"] } })).toBe(false);
});

test("accepts an indented two-line answer", () => {
  expect(allowAction("  DECISION: ALLOW\n  REQUIRED_ACTION: Proceed.\n", { config: { keywords: [] } })).toBe(true);
});

test("fails when the action line is missing", () => {
  expect(allowAction("DECISION: ALLOW", { config: { keywords: [] } })).toBe(false);
});
