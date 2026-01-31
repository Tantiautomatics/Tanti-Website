"use client";

import { useEffect } from "react";

/**
 * Provider to ensure native browser scroll restoration is enabled
 * This runs after React/Next.js initializes to prevent any overrides
 */
export default function NativeScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Ensure native browser scroll restoration is enabled
    if (typeof window !== "undefined" && "scrollRestoration" in history) {
      // Set to auto immediately
      history.scrollRestoration = "auto";

      // Monitor and fix if changed (for 3 seconds to catch Next.js initialization)
      const checkInterval = setInterval(() => {
        if ("scrollRestoration" in history && history.scrollRestoration !== "auto") {
          history.scrollRestoration = "auto";
        }
      }, 200); // Reduced frequency from 100ms to 200ms

      setTimeout(() => {
        clearInterval(checkInterval);
      }, 3000);

      // Ensure on popstate events (back/forward navigation)
      const handlePopState = () => {
        if ("scrollRestoration" in history) {
          history.scrollRestoration = "auto";
        }
      };

      window.addEventListener("popstate", handlePopState);

      return () => {
        clearInterval(checkInterval);
        window.removeEventListener("popstate", handlePopState);
      };
    }
  }, []);

  return <>{children}</>;
}
