import { randomBytes } from "node:crypto";

// Unambiguous alphabet (no 0/O, 1/I/L) for human-facing references.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/** Short, human-friendly booking reference, e.g. "AB-7QK3M". */
export function bookingReference(): string {
  const bytes = randomBytes(5);
  let out = "";
  for (let i = 0; i < 5; i++) out += ALPHABET[bytes[i] % ALPHABET.length];
  return `AB-${out}`;
}

/** Opaque, unguessable token for the public cancel/reschedule link. */
export function manageToken(): string {
  return randomBytes(32).toString("base64url");
}
