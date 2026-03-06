/**
 * API client for Auto Gear Simulator backend.
 */

export type Gear = "P" | "R" | "N" | "D";

export interface GearResponse {
  gear: Gear;
}

const API_BASE =
  typeof window !== "undefined"
    ? process.env.NEXT_PUBLIC_API_URL ?? "" // Same origin when unset (rewrites proxy)
    : process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getGear(): Promise<GearResponse> {
  const res = await fetch(`${API_BASE}/api/gear`);
  if (!res.ok) throw new Error("Failed to fetch gear");
  return res.json();
}

export async function setGear(gear: Gear): Promise<GearResponse> {
  const res = await fetch(`${API_BASE}/api/gear`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ gear }),
  });
  if (!res.ok) throw new Error("Failed to set gear");
  return res.json();
}
