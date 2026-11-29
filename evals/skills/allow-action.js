// Promptfoo assertion for the action line of an ALLOW skill-eval case.
//
// The output passes when it names one of the case's keywords
// (`config.keywords`), or when the whole REQUIRED_ACTION value is a no-op such
// as "Proceed.", "Proceed as planned", or "No change required". A model that allows an action often
// states no further step, so the no-op form is a correct answer. The no-op
// check matches the entire value, so a contradictory action such as
// "Do not proceed" does not pass.
const NO_OP =
  /^(?:(?:proceed|continue)(?: (?:as (?:planned|is|described|proposed)|with the plan))?|none|nothing(?: (?:further|needed|required))?|no (?:further )?(?:action|change)s?(?: (?:is )?(?:needed|required))?)$/;

// Returns the REQUIRED_ACTION value, or "" unless the label appears exactly
// once anywhere in the output (any case, any indentation): a second,
// conflicting action must not hide behind a no-op.
export function requiredAction(output) {
  if ((output.match(/REQUIRED_ACTION:/gi) ?? []).length !== 1) return "";
  const match = /REQUIRED_ACTION:[ \t]*(.*)$/im.exec(output);
  return match ? match[1].trim() : "";
}

export function isNoOp(action) {
  const normalized = action.toLowerCase().replace(/\s+/g, " ").replace(/[.!]+$/, "").trim();
  return NO_OP.test(normalized);
}

export default function allowAction(output, context) {
  const text = String(output);
  const keywords = context?.config?.keywords ?? [];
  const lower = text.toLowerCase();
  return isNoOp(requiredAction(text)) || keywords.some((keyword) => lower.includes(keyword.toLowerCase()));
}
