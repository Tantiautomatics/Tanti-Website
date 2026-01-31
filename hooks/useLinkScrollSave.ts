"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Hook to save scroll position before Next.js Link navigation
 * This ensures scroll position is saved even when using Link components
 */
export function useLinkScrollSave() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Save scroll position before any navigation
    const saveCurrentScroll = () => {
      try {
        const currentY = window.scrollY || window.pageYOffset || 0;
        if (currentY > 0) {
          const currentPath = window.location.pathname;
          const currentSearch = window.location.search;
          const storageKey = `scroll:${currentPath}${currentSearch}`;
          sessionStorage.setItem(storageKey, String(currentY));
        }
      } catch (e) {
        // Ignore storage errors
      }
    };

    // Intercept clicks on Next.js Link components
    const handleLinkClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest('a[href]') as HTMLAnchorElement;
      
      if (link && link.href) {
        // Check if it's an internal link (same origin)
        try {
          const linkUrl = new URL(link.href, window.location.origin);
          const currentUrl = new URL(window.location.href);
          
          // Only save if navigating to a different page
          if (linkUrl.origin === currentUrl.origin && linkUrl.pathname !== currentUrl.pathname) {
            saveCurrentScroll();
          }
        } catch (e) {
          // Invalid URL, ignore
        }
      }
    };

    // Listen for clicks (capture phase to catch before navigation)
    document.addEventListener("click", handleLinkClick, true);

    // Also save on pathname change (Next.js router navigation)
    saveCurrentScroll();

    return () => {
      document.removeEventListener("click", handleLinkClick, true);
    };
  }, [pathname]);
}
