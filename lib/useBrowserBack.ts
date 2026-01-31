"use client";

/**
 * Hook to use browser history back navigation
 * Ensures proper scroll restoration when using window.history.back()
 * 
 * @example
 * ```tsx
 * import { useBrowserBack } from "@/lib/useBrowserBack";
 * 
 * function MyComponent() {
 *   const handleBack = useBrowserBack();
 *   
 *   return (
 *     <button onClick={handleBack}>Go Back</button>
 *   );
 * }
 * ```
 */
export function useBrowserBack() {
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      // Use native browser history back - triggers popstate event
      // Scroll restoration will automatically handle scroll position
      window.history.back();
    }
  };

  return handleBack;
}

/**
 * Direct function to go back using browser history
 * Use this when you need to call back navigation outside of a component
 * 
 * @example
 * ```tsx
 * import { goBack } from "@/lib/useBrowserBack";
 * 
 * function handleClick() {
 *   goBack();
 * }
 * ```
 */
export function goBack() {
  if (typeof window !== "undefined" && window.history.length > 1) {
    window.history.back();
  }
}
