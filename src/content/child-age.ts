// Child age question on the Home Leadership Kit form.
// Age ranges only: no date of birth, exact age or child's name is collected.
// The values are what the backend stores; keep them in step with the backend allowlist.
export const childAgeBands = [
  { value: "under-5", label: "Under 5" },
  { value: "5-8", label: "5 to 8" },
  { value: "9-11", label: "9 to 11" },
  { value: "12-14", label: "12 to 14" },
  { value: "15-plus", label: "15 or older" },
] as const;
export type ChildAgeBand = (typeof childAgeBands)[number]["value"];
export const childAgeQuestion = {
  label: "Your child's age",
  hint: "If you have more than one child, choose the one you'll try the kit with. We only ask for an age range, not a name or date of birth.",
  placeholder: "Choose an age range",
  error: "Choose your child's age range.",
};
export function isChildAgeBand(value: string): value is ChildAgeBand {
  return childAgeBands.some(band => band.value === value);
}
