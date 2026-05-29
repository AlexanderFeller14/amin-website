import "server-only";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

// AES-256-GCM encryption of OAuth tokens at rest. Format: iv.tag.ciphertext
// (each base64url). Key is a 32-byte base64 value in CALENDAR_TOKEN_KEY.

function key(): Buffer {
  const raw = process.env.CALENDAR_TOKEN_KEY;
  if (!raw) throw new Error("CALENDAR_TOKEN_KEY is not set.");
  const buf = Buffer.from(raw, "base64");
  if (buf.length !== 32) throw new Error("CALENDAR_TOKEN_KEY must decode to 32 bytes (base64).");
  return buf;
}

export function encryptToken(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv.toString("base64url"), tag.toString("base64url"), enc.toString("base64url")].join(".");
}

export function decryptToken(blob: string): string {
  const [ivS, tagS, encS] = blob.split(".");
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(ivS, "base64url"));
  decipher.setAuthTag(Buffer.from(tagS, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(encS, "base64url")), decipher.final()]).toString("utf8");
}
