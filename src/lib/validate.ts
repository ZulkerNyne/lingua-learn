const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: unknown): string | null {
  if (typeof email !== "string") return "Email is required";
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length > 255) return "Email too long";
  if (!EMAIL_RE.test(trimmed)) return "Invalid email format";
  return null;
}

export function validateString(value: unknown, field: string, min = 1, max = 500): string | null {
  if (typeof value !== "string") return `${field} is required`;
  if (value.trim().length < min) return `${field} must be at least ${min} characters`;
  if (value.trim().length > max) return `${field} must be at most ${max} characters`;
  return null;
}

export function validatePassword(password: unknown): string | null {
  if (typeof password !== "string") return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (password.length > 128) return "Password too long";
  return null;
}
