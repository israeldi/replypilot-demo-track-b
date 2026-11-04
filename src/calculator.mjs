export const defaults = Object.freeze({ tickets: "2400", minutes: "7", hourlyCost: "30", automation: "65" });
export const fields = Object.freeze([
  { key: "tickets", label: "Monthly support tickets", unit: "tickets", hint: "A whole number, including zero.", step: "1" },
  { key: "minutes", label: "Average time per ticket", unit: "minutes", hint: "Your current average handling time.", step: "any" },
  { key: "hourlyCost", label: "Hourly support staff cost", unit: "USD / hour", hint: "Use your own hourly labor cost.", step: "any" },
  { key: "automation", label: "Tickets automated by AI", unit: "%", hint: "Choose a percentage from 0 to 100.", step: "any" }
]);
export function calculateEstimate(input) {
  const errors = {}, values = {};
  for (const field of fields) {
    const raw = input[field.key];
    if (raw === null || raw === undefined || String(raw).trim() === "") {
      errors[field.key] = "Enter a value."; continue;
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) errors[field.key] = "Enter a finite number.";
    else if (value < 0) errors[field.key] = "Use zero or a positive number.";
    else if (field.key === "tickets" && !Number.isInteger(value)) errors[field.key] = "Use a whole number of tickets.";
    else if (field.key === "automation" && value > 100) errors[field.key] = "Use a percentage from 0 to 100.";
    else values[field.key] = value;
  }
  if (Object.keys(errors).length) return { valid: false, errors, hours: null, savings: null };
  const hours = values.tickets * values.minutes / 60 * (values.automation / 100);
  const savings = hours * values.hourlyCost;
  if (!Number.isFinite(hours) || !Number.isFinite(savings)) {
    return { valid: false, errors: { tickets: "These values are too large. Use smaller values." }, hours: null, savings: null };
  }
  return { valid: true, errors: {}, hours, savings };
}
export const plans = Object.freeze([
  { name: "Starter", monthlyCents: 1900, description: "A calmer inbox for a small team.", features: ["One shared workspace", "Reply suggestions", "Human handoff"] },
  { name: "Growth", monthlyCents: 4900, description: "Keep your growing support team in sync.", features: ["Three shared workspaces", "Knowledge collections", "Conversation insights"], featured: true },
  { name: "Scale", monthlyCents: 9900, description: "A consistent experience across teams.", features: ["Ten shared workspaces", "Team controls", "Priority routing"] }
]);
export function planPrice(monthlyCents, billing) {
  if (!Number.isInteger(monthlyCents) || monthlyCents < 0) throw new RangeError("Invalid plan price");
  if (billing === "monthly") return { monthly: monthlyCents / 100, total: monthlyCents / 100, period: "month" };
  if (billing !== "yearly") throw new RangeError("Invalid billing period");
  const annualCents = Math.round(monthlyCents * 12 * 0.8);
  return { monthly: annualCents / 1200, total: annualCents / 100, period: "year" };
}
