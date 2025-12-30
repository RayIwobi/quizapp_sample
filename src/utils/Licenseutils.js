// src/utils/licenseUtils.js

// 🔐 SECRET used for offline code validation
// Replace this with your own long random string

/* global BigInt */
const SECRET = "3x$7pZ!9QnF4v@12Kc8Rm#0LsTzWbE5H";

function str2ab(str) {
  return new TextEncoder().encode(str);
}

async function hmacSha256(message, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    str2ab(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, str2ab(message));
  return new Uint8Array(signature);
}

function toBase36Truncated(bytes, length = 8) {
  const hex = Array.from(bytes)
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");

  const big = BigInt("0x" + hex);
  let base36 = big.toString(36).toUpperCase();

  return base36.replace(/[^A-Z0-9]/g, "").slice(0, length).padEnd(length, "0");
}

export async function generateCodeFromDeviceId(deviceId, len = 8) {
  const digest = await hmacSha256(deviceId.trim().toUpperCase(), SECRET);
  return `ACT-${toBase36Truncated(digest, len)}`;
}

export async function verifyCode(deviceId, inputCode, len = 8) {
  if (!inputCode || !inputCode.toUpperCase().startsWith("ACT-")) return false;

  const expected = await generateCodeFromDeviceId(deviceId, len);

  return expected.toUpperCase() === inputCode.toUpperCase();
}
