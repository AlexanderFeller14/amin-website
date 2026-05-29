import "server-only";
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
  type AuthenticatorTransportFuture,
  type RegistrationResponseJSON,
  type AuthenticationResponseJSON,
} from "@simplewebauthn/server";
import type { PasskeyCredential } from "@/lib/db/schema";

function rp() {
  const rpID = process.env.WEBAUTHN_RP_ID;
  const origin = process.env.WEBAUTHN_ORIGIN;
  const rpName = process.env.WEBAUTHN_RP_NAME ?? "Terminbuchung";
  if (!rpID || !origin) throw new Error("WEBAUTHN_RP_ID / WEBAUTHN_ORIGIN are not set.");
  return { rpID, origin, rpName };
}

function transportsOf(c: PasskeyCredential): AuthenticatorTransportFuture[] | undefined {
  return (c.transports as AuthenticatorTransportFuture[] | null) ?? undefined;
}

export async function registrationOptions(
  user: { id: string; email: string },
  existing: PasskeyCredential[],
) {
  const { rpID, rpName } = rp();
  return generateRegistrationOptions({
    rpName,
    rpID,
    userName: user.email,
    userID: new TextEncoder().encode(user.id),
    attestationType: "none",
    excludeCredentials: existing.map((c) => ({ id: c.credentialId, transports: transportsOf(c) })),
    authenticatorSelection: { residentKey: "preferred", userVerification: "preferred" },
  });
}

export async function verifyRegistration(response: RegistrationResponseJSON, expectedChallenge: string) {
  const { rpID, origin } = rp();
  return verifyRegistrationResponse({
    response,
    expectedChallenge,
    expectedOrigin: origin,
    expectedRPID: rpID,
    requireUserVerification: false,
  });
}

export async function authenticationOptions(creds: PasskeyCredential[]) {
  const { rpID } = rp();
  return generateAuthenticationOptions({
    rpID,
    allowCredentials: creds.map((c) => ({ id: c.credentialId, transports: transportsOf(c) })),
    userVerification: "preferred",
  });
}

export async function verifyAuthentication(
  response: AuthenticationResponseJSON,
  expectedChallenge: string,
  cred: PasskeyCredential,
) {
  const { rpID, origin } = rp();
  return verifyAuthenticationResponse({
    response,
    expectedChallenge,
    expectedOrigin: origin,
    expectedRPID: rpID,
    credential: {
      id: cred.credentialId,
      publicKey: new Uint8Array(Buffer.from(cred.publicKey, "base64url")),
      counter: cred.counter,
      transports: transportsOf(cred),
    },
    requireUserVerification: false,
  });
}
