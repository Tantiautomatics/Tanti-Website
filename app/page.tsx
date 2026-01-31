"use client";

import React, { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/hero";
import ErrorBoundary from "@/components/error-boundary";
import HowItWorks from "@/components/how-it-works";

// Note: Cannot use static generation with "use client" - keeping as client component for interactivity

// Lazy load components with proper error handling - optimized for faster loading
// Preload these components earlier by starting import immediately
const Features = dynamic(() => import("@/components/features"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 animate-pulse rounded-lg" />
});

const Testimonials = dynamic(() => import("@/components/testimonials"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 animate-pulse rounded-lg" />
});

const Integrations = dynamic(() => import("@/components/integrations"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 animate-pulse rounded-lg" />
});

// Note: dynamic = 'force-static' conflicts with "use client", so we'll use revalidate instead
// Remove the export const dynamic line above since this is a client component

// Preload component chunks after initial render - moved to useEffect to prevent hydration issues

// Optimized LazyLoad wrapper component - reduced overhead
const LazyLoad = React.memo(function LazyLoad({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || inView) return;

    // Create observer immediately - no delay
    if (observerRef.current || !ref.current) return;

    observerRef.current = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (observerRef.current) {
            observerRef.current.disconnect();
            observerRef.current = null;
          }
        }
      },
      { 
        rootMargin: "200px", // Further reduced for faster initial render
        threshold: 0.01 
      }
    );
    
    if (ref.current) {
      observerRef.current.observe(ref.current);
    }
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, [inView]);

  return <div ref={ref} style={{ minHeight: inView ? 'auto' : '200px' }}>{inView ? children : null}</div>;
});

export default function Home() {
  // Removed preloading - let dynamic imports handle loading naturally to reduce initial load

  return (
    <div className="min-h-screen px-3 sm:px-4 text-black w-full max-w-full overflow-x-hidden" style={{ backgroundColor: '#F5F5F0' }}>
      <Hero />
      <ErrorBoundary>
        <HowItWorks />
      </ErrorBoundary>
      <ErrorBoundary>
        <LazyLoad>
          <Features />
        </LazyLoad>
      </ErrorBoundary>
      <ErrorBoundary>
        <LazyLoad>
          <Integrations />
        </LazyLoad>
      </ErrorBoundary>
      <ErrorBoundary>
        <LazyLoad>
          <Testimonials />
        </LazyLoad>
      </ErrorBoundary>
    </div>
  );
}
