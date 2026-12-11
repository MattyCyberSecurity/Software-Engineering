import { useEffect, useState } from "react";
import { checkHealth } from "../services/api.js";

/**
 * Poll /api/health so the header can show whether Alan is online (Week 9).
 * @param {number} [intervalMs] - How often to check
 * @returns {"checking" | "online" | "offline"}
 */
export function useServerStatus(intervalMs = 10000) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let cancelled = false;
    async function check() {
      const ok = await checkHealth();
      if (!cancelled) setStatus(ok ? "online" : "offline");
    }
    check();
    const timer = setInterval(check, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [intervalMs]);

  return status;
}
