// src/utils/deviceId.js
/* global BigInt */

import { Device } from "@capacitor/device";

function bytesToBase36Short(bytes, length = 6) {
  const hex = Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
  const big = BigInt("0x" + hex);
  const base36 = big.toString(36).toUpperCase();
  return base36.replace(/[^A-Z0-9]/g, "").slice(0, length).padEnd(length, "0");
}

export async function getShortDeviceId() {
  const info = await Device.getId();
  const raw = info.identifier || info.uuid || "UNKNOWN";

  const data = new TextEncoder().encode(raw);
  const hash = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hash);

  const short = bytesToBase36Short(bytes, 6);
  return `DVC-${short}`;
}
