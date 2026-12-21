export type FormErrors = { name?: string; email?: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLead(values: { name: string; email: string }): FormErrors {
  const errors: FormErrors = {};
  if (values.name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!emailPattern.test(values.email)) errors.email = "Please enter a valid email address.";
  return errors;
}
