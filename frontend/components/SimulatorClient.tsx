"use client";

import { useState, useEffect, useCallback } from "react";
import { getGear, setGear, type Gear } from "@/lib/api";
import GearDisplay from "./GearDisplay";
import GearButtons from "./GearButtons";

/**
 * Client-side simulator container: fetches gear state, handles button clicks.
 */
export default function SimulatorClient() {
  const [gear, setGearState] = useState<Gear>("P");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshGear = useCallback(async () => {
    try {
      const res = await getGear();
      setGearState(res.gear);
      setError(null);
    } catch (e) {
      setError("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshGear();
  }, [refreshGear]);

  const handleSelectGear = async (newGear: Gear) => {
    if (newGear === gear) return;
    setLoading(true);
    try {
      const res = await setGear(newGear);
      setGearState(res.gear);
      setError(null);
    } catch (e) {
      setError("Failed to change gear");
    } finally {
      setLoading(false);
    }
  };

  if (loading && gear === "P") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
        <p className="text-zinc-500">Connecting...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-12 bg-zinc-950 px-4">
      <h1 className="text-xl font-semibold uppercase tracking-widest text-zinc-500">
        Auto Gear Simulator
      </h1>

      <GearDisplay gear={gear} />

      <GearButtons
        currentGear={gear}
        onSelect={handleSelectGear}
        disabled={loading}
      />

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
