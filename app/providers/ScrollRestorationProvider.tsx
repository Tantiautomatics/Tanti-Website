"use client";

import { useScrollRestoration, UseScrollRestorationOptions } from "@/lib/useScrollRestoration";
import { useLinkScrollSave } from "@/hooks/useLinkScrollSave";

/**
 * Provider component for scroll restoration in App Router
 * 
 * This component should be included in the root layout to enable
 * scroll restoration across all pages in the app.
 * 
 * Features:
 * - Saves scroll position before route changes
 * - Restores scroll position on browser back/forward navigation
 * - Uses sessionStorage (not localStorage)
 * - Handles browser back/forward correctly
 * - Does not affect normal forward navigation
 * - Works smoothly without flicker
 * 
 * @example
 * ```tsx
 * // app/layout.tsx
 * import ScrollRestorationProvider from "@/app/providers/ScrollRestorationProvider";
 * 
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <ScrollRestorationProvider>
 *           {children}
 *         </ScrollRestorationProvider>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 */
export default function ScrollRestorationProvider({
  children,
  disabled = false,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  // Main scroll restoration hook
  useScrollRestoration({ disabled });
  
  // Additional hook to save scroll position on Link clicks
  useLinkScrollSave();
  
  return <>{children}</>;
}

