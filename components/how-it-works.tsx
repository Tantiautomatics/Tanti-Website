"use client";

import { useState, useEffect, useMemo, memo, useRef } from "react";
// Tree-shake Framer Motion - only import what we use
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

// Normalize image URL to ensure consistent encoding between server and client
// This prevents hydration mismatches with Next.js Image component
function normalizeImageUrl(url: string): string {
  // If URL is already encoded (contains %), return as-is to avoid double encoding
  if (url.includes('%')) {
    return url;
  }
  
  // If URL starts with '/', encode it consistently
  if (url.startsWith('/')) {
    try {
      // Split path into segments
      const parts = url.split('/').filter(Boolean);
      
      // Encode each segment consistently using encodeURIComponent
      // This ensures spaces become %20, & becomes %26, etc.
      const encodedParts = parts.map(part => encodeURIComponent(part));
      
      // Reconstruct path with leading slash
      return '/' + encodedParts.join('/');
    } catch {
      // If any error occurs, return original URL
      return url;
    }
  }
  return url;
}

// Image component with fallback support
// This component ensures server/client hydration consistency by using regular img tag for problematic files
function ImageWithFallback({ 
  src, 
  fallback, 
  alt, 
  fill, 
  className, 
  loading = "lazy", 
  priority = false, 
  sizes 
}: { 
  src: string; 
  fallback?: string; 
  alt: string; 
  fill?: boolean; 
  className?: string; 
  loading?: "lazy" | "eager" | undefined; 
  priority?: boolean; 
  sizes?: string;
}) {
  // Check if src contains special characters that cause hydration issues with Next.js Image
  const hasSpecialChars = useMemo(() => {
    return src.includes(' ') || src.includes('&') || src.includes('%');
  }, [src]);
  
  const [hasError, setHasError] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  // Track mount state to prevent hydration mismatches
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Reset error when src changes (only after mount)
  useEffect(() => {
    if (isMounted) {
    setHasError(false);
    }
  }, [src, isMounted]);

  // For images with special characters, use regular img tag to avoid Next.js URL encoding issues
  // Always use src directly for initial render to ensure server/client match
  // Only switch to fallback after mount and error (client-side only)
  if (hasSpecialChars) {
    // Use src directly for initial render - this ensures server/client match
    const imageSrc = (hasError && fallback) ? fallback : src;
    
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        loading={loading}
        onError={() => {
          // Only handle error after mount to prevent hydration mismatch
          if (fallback && !hasError && isMounted) {
            setHasError(true);
          }
        }}
        style={fill ? {
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        } : undefined}
      />
    );
  }

  // For normal images, use Next.js Image component
  const normalizedSrc = useMemo(() => normalizeImageUrl(src), [src]);
  const normalizedFallback = useMemo(() => fallback ? normalizeImageUrl(fallback) : undefined, [fallback]);
  const normalizedImageSrc = hasError && normalizedFallback ? normalizedFallback : normalizedSrc;

  // When priority is true, Next.js Image handles loading automatically
  // Don't pass loading prop when priority is true to avoid hydration mismatch
  const imageProps = priority 
    ? { priority: true }
    : loading ? { loading } : {};

  return (
    <Image
      key={normalizedSrc}
      src={normalizedImageSrc}
      alt={alt}
      fill={fill}
      className={className}
      {...imageProps}
      sizes={sizes}
      quality={85}
      onError={() => {
        if (normalizedFallback && !hasError) {
          setHasError(true);
        }
      }}
    />
  );
}

// ABB-style Image Card Component - Full-width image with text overlay
function ImageCard({ 
  step, 
  index
}: { 
  step: { number: string; title: string; description: string; image: string; fallbackImage: string; href: string; buttonText?: string };
  index: number;
}) {
  return (
    <motion.div
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = x * 10; // left / right
        const rotateX = -y * 10; // up / down
        el.style.setProperty("--tilt-x", `${rotateX}deg`);
        el.style.setProperty("--tilt-y", `${rotateY}deg`);
        el.style.setProperty("--tilt-scale", "1.03");
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.setProperty("--tilt-x", "0deg");
        el.style.setProperty("--tilt-y", "0deg");
        el.style.setProperty("--tilt-scale", "1");
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "200px" }}
      transition={{ 
        duration: 0.3,
        ease: "easeOut",
        delay: index * 0.1
      }}
      className="relative h-64 sm:h-80 md:h-96 overflow-hidden rounded-3xl card-tilt shadow-[0_18px_45px_rgba(15,23,42,0.18)] bg-white/70 backdrop-blur-xl"
    >
      <ImageWithFallback
        src={step.image}
        fallback={step.fallbackImage}
        alt={step.title}
        fill
        className="object-cover brightness-75"
        priority={index === 0}
        loading={index === 0 ? undefined : "lazy"}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Centered white text overlay */}
      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
        <div className="text-white">
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            {step.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

// ABB-style Text Block Component - White background with headline, description, and button
function TextBlock({ 
  step, 
  index
}: { 
  step: { number: string; title: string; description: string; image: string; fallbackImage: string; href: string; buttonText?: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "200px" }}
      transition={{ 
        duration: 0.3,
        ease: "easeOut",
        delay: index * 0.1 + 0.15
      }}
      className="bg-white p-6 sm:p-8 md:p-10 h-full flex flex-col"
    >
      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-gray-900 uppercase tracking-tight">
        {step.title}
      </h3>
      
      <p className="text-sm sm:text-base text-gray-700 mb-6 leading-relaxed flex-grow">
        {step.description}
      </p>

      <Link href={step.href} className="mt-auto">
        <button className="px-6 py-3 bg-white border-2 border-black text-black font-semibold rounded-sm hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2 w-full sm:w-auto">
          {step.buttonText || "Learn More"}
          <ArrowRight className="w-5 h-5" />
        </button>
      </Link>
    </motion.div>
  );
}

function HowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Static steps configuration with pre-computed href values to prevent hydration errors
  const steps = [
    {
      number: "01",
      title: "Commercial",
      href: "/commercial", // Static href - no dynamic computation
      description:
        "Intelligent automation systems for commercial spaces. Enhance efficiency, safety, and sustainability with smart building solutions.",
      image: "/Industry - Commercial - Institutional & Industrial 1.jpeg",
      fallbackImage: "/tanti/commercial.jpg",
      buttonText: "Explore Commercial Solutions",
    },
    {
      number: "02",
      title: "Residential",
      href: "/residential", // Static href - no dynamic computation
      description:
        "Smart lighting and automation solutions for your home. Control your entire home seamlessly from anywhere.",
      image: "/Res.jpg",
      fallbackImage: "/tanti/residential image.jpg",
      buttonText: "Discover Home Automation",
    },
    {
      number: "03",
      title: "Solar",
      href: "/solar", // Static href - no dynamic computation
      description:
        "Comprehensive solar energy solutions for residential and commercial projects. Reduce costs and environmental impact.",
      image: "/Solar.jpeg",
      fallbackImage: "/images/HowItWorks/step3.webp",
      buttonText: "View Solar Solutions",
    },
    {
      number: "04",
      title: "MEP",
      href: "/mep", // Static href - no dynamic computation
      description:
        "Expert mechanical, electrical, and plumbing engineering services. Optimal system design, installation, and maintenance.",
      image: "/MEP.jpeg",
      fallbackImage: "/tanti/security.jpg",
      buttonText: "Learn About MEP Services",
    },
  ] as const;

  // Removed carousel functionality - now using ABB-style static layout

  return (
    <section
      id="cards-section"
      ref={(el) => {
        sectionRef.current = el;
      }}
      onMouseMove={(e) => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--mx", `${x}%`);
        el.style.setProperty("--my", `${y}%`);
        el.dataset.spotlight = "on";
      }}
      onMouseLeave={() => {
        const el = sectionRef.current;
        if (!el) return;
        el.dataset.spotlight = "off";
      }}
      className="py-16 sm:py-20 md:py-24 relative overflow-hidden soft-gradient-bg cursor-spotlight"
      data-spotlight="off"
    >
      {/* Soft animated background blobs to match home styling */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-24 -right-10 h-72 w-72 rounded-full bg-blue-400/25 blur-3xl soft-gradient-orbit" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl soft-gradient-orbit" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "200px" }}
                  transition={{ 
                    duration: 0.3,
                    ease: "easeOut"
                  }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-900">
            What We Offer
          </h2>
        </motion.div>

        {/* Desktop view - ABB-style layout: Image cards on top, text blocks below */}
        <div className="hidden sm:block">
          {/* Image cards row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
            {steps.map((step, index) => (
              <ImageCard
                key={`image-${index}`}
                step={step}
                index={index}
              />
            ))}
          </div>
          
          {/* Text blocks row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {steps.map((step, index) => (
              <TextBlock
                key={`text-${index}`}
                step={step}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Mobile view - ABB-style stacked layout */}
        <div className="sm:hidden space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="mb-6">
              <ImageCard
                step={step}
                index={index}
              />
              <TextBlock
                step={step}
                index={index}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// Memoize component to prevent unnecessary re-renders
export default memo(HowItWorks)
