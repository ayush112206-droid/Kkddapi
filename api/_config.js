import crypto from "crypto";

// ──────────────────────────────────────────────
//  USERS – seedha yahan edit karo, koi env nahi
//  Naya user add karna ho to userId + token bharo
// ──────────────────────────────────────────────
export const USERS = [
  {
    userId: "213618",
    token:  "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6IjIxMzYxOCIsImVtYWlsIjoiZmV5bmxlYXJuODY3QGdtYWlsLmNvbSIsIm5hbWUiOiJTQU1FRVIiLCJ0aW1lc3RhbXAiOjE3NzE0MTA2NzIsInRlbmFudFR5cGUiOiJ1c2VyIiwidGVuYW50TmFtZSI6ImRpc2hhb25saW5lY2xhc3Nlc19kYiIsInRlbmFudElkIjoiIiwiZGlzcG9zYWJsZSI6ZmFsc2V9.3brTy5ENwRXrUrpYtdy7xBPMXbAcpozI8LvNwDgIZrk",
  },
  { userId: "", token: "" }, // User 2 – yahan bharo
  { userId: "", token: "" }, // User 3 – yahan bharo
  { userId: "", token: "" }, // User 4 – yahan bharo
];

export const BASE_URL = "https://dishaonlineclassesapi.classx.co.in";

const BASE_HEADERS = {
  accept:           "*/*",
  "auth-key":       "appxapi",
  "client-service": "Appx",
  source:           "website",
  origin:           "https://dishaonlineclasses.com/",
  referer:          "https://dishaonlineclasses.com/",
  "user-agent":     "Mozilla/5.0",
};

// AES key – change mat karo
const DECRYPT_KEY = Buffer.from("638udh3829162018");

// ──────────────────────────────────────────────
//  Valid user dhundho (token wala)
// ──────────────────────────────────────────────
export function getValidUserIndex(preferred = 0) {
  if (USERS[preferred]?.token) return preferred;
  const fallback = USERS.findIndex((u) => u.token);
  return fallback === -1 ? 0 : fallback;
}

export function getHeaders(userIndex = 0) {
  const idx  = getValidUserIndex(userIndex);
  const user = USERS[idx];
  return {
    ...BASE_HEADERS,
    authorization: user.token,
    "user-id":     user.userId,
  };
}

// ──────────────────────────────────────────────
//  AES-128-CBC decrypt
// ──────────────────────────────────────────────
export function decrypt(enc) {
  try {
    if (!enc) return null;
    const [data, iv_b64] = enc.split(":");
    const ciphertext = Buffer.from(data, "base64");
    const iv         = Buffer.from(iv_b64, "base64");
    const decipher   = crypto.createDecipheriv("aes-128-cbc", DECRYPT_KEY, iv);
    let decrypted    = decipher.update(ciphertext);
    decrypted        = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString("utf-8");
  } catch {
    return null;
  }
}
