"use client"
// Version: 2025-01-10 - Video Door Phone navigation fix

import { useState, useEffect, memo, useCallback, useMemo } from "react"
import { motion } from "framer-motion"
// Tabs removed in favor of a static 2x2 card grid
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"

function ModernFeatures() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  // Set mounted state to true on client-side
  useEffect(() => {
    setMounted(true)
  }, [])

  // Memoize navigation path function to prevent recreation
  const getFeaturePath = useCallback((feature: { id: string; title: string }) => {
    // Explicitly handle ABB F@H first - check both title and id
    if (feature.title === "ABB F@H" || feature.id === "abb-fh") {
      return "/abb-free-at-home"
    }
    if (feature.title === "Controls") {
      return "/products/controls"
    } else if (feature.title === "Video Door Phone") {
      return "/video-door-phone"
    } else if (feature.title === "IOT") {
      return "/legrand-iot"
    }
    return "#"
  }, [])

  const features = [
    {
      id: "abb-fh",
      title: "ABB F@H",
      description:
        "Transform your home into a smart haven with our comprehensive residential automation solutions.",
      benefits: [
        "Wired Lighting Automation (KNX)",
        "Wireless Lighting Automation (IoT)",
        "Smart switches and controls",
        "Home entertainment systems",
      ],
      image: "/ABB F@H.jpeg",
    },
    {
      id: "commercial",
      title: "Controls",
      description:
        "Smart and energy efficient buildings with advanced building management systems and lighting control.",
      benefits: [
        "Lighting Management System (LMS)",
        "Building Management System (BMS)",
        "Emergency exit signage lighting",
        "Energy optimization solutions",
      ],
      image: "/Switching.jpg",
    },
    {
      id: "security",
      title: "Video Door Phone",
      description:
        "Comprehensive security solutions to protect your home and business with advanced surveillance and access control.",
      benefits: [
        "IP CCTV with face recognition",
        "Intrusion alarm systems",
        "Video door phone systems",
        "Access control and digital locks",
      ],
      image: "/video%20door%20phone.jpg",
    },
    {
      id: "entertainment",
      title: "IOT",
      description: "Experience world-class cinema and audio solutions tailored to your needs and preferences.",
      benefits: [
        "Home theater systems",
        "Zonal audio distribution",
        "Commercial AV solutions",
        "Conference room setups",
      ],
      image: "/IOT.jpg",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  // Tabs removed; keep component stable

  // Prepare stable dimensions for content to prevent layout shifts
  const contentStyle = { minHeight: "auto" }

  return (
    <section id="features" className="py-2 px-4 sm:py-3 md:py-4 relative" style={{ backgroundColor: '#F5F5F0' }}>
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-[50px]"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-amber-500/5 rounded-full blur-[50px]"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-0 sm:mb-1"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-[#06b6d4]">Our Solutions</h2>
          <p className="text-sm sm:text-base md:text-lg text-black/70 max-w-2xl mx-auto mb-8">
            Comprehensive automation solutions for residential, commercial, and security needs
          </p>
        </motion.div>

        {/* 2x2 four-card grid with column-based scroll animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Left Column - Cards animate from left */}
          <div className="space-y-4 md:space-y-6">
            {features.slice(0, 2).map((feature, idx) => {
              const absoluteIndex = idx;
              return (
              <motion.div
                key={feature.id}
                initial={mounted ? { opacity: 0, x: -50, y: 10 } : { opacity: 1, x: 0, y: 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ 
                  duration: 0.3, 
                  delay: idx * 0.05,
                  ease: "easeOut"
                }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-sm opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    // Use Next.js router for proper browser history support
                    if (feature.id === "abb-fh" || feature.title === "ABB F@H") {
                      router.push("/abb-free-at-home");
                      return;
                    }
                    // Handle Video Door Phone navigation
                    if (feature.title === "Video Door Phone" || feature.id === "security") {
                      router.push("/video-door-phone");
                      return;
                    }
                    // Handle IOT navigation
                    if (feature.title === "IOT" || feature.id === "entertainment") {
                      router.push("/legrand-iot");
                      return;
                    }
                    const path = getFeaturePath(feature);
                    if (path && path !== "#") {
                      router.push(path);
                    }
                  }}
                  className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-lg cursor-pointer block"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (feature.id === "abb-fh" || feature.title === "ABB F@H") {
                        router.push("/abb-free-at-home");
                      } else if (feature.title === "Video Door Phone" || feature.id === "security") {
                        router.push("/video-door-phone");
                      } else if (feature.title === "IOT" || feature.id === "entertainment") {
                        router.push("/legrand-iot");
                      } else {
                        const path = getFeaturePath(feature);
                        if (path && path !== "#") {
                          router.push(path);
                        }
                      }
                    }
                  }}
                >
                  <div className="relative h-64 sm:h-72 md:h-[360px]">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="absolute inset-0 h-full w-full object-cover"
                      priority={absoluteIndex === 0}
                      loading={absoluteIndex === 0 ? undefined : "lazy"}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={72}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white drop-shadow">{feature.title}</h3>
                      <p className="mt-1 text-white/90 max-w-xl hidden sm:block">{feature.description}</p>
                      <div 
                        className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 shadow-md group-hover:shadow-xl transition-all pointer-events-none"
                      >
                        Discover More
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>

          {/* Right Column - Cards animate from right */}
          <div className="space-y-4 md:space-y-6">
            {features.slice(2, 4).map((feature, idx) => {
              const absoluteIndex = idx + 2;
              return (
              <motion.div
                key={feature.id}
                initial={mounted ? { opacity: 0, x: 50, y: 10 } : { opacity: 1, x: 0, y: 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ 
                  duration: 0.3, 
                  delay: idx * 0.05,
                  ease: "easeOut"
                }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-sm opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    // Use Next.js router for proper browser history support
                    if (feature.id === "abb-fh" || feature.title === "ABB F@H") {
                      router.push("/abb-free-at-home");
                      return;
                    }
                    // Handle Video Door Phone navigation
                    if (feature.title === "Video Door Phone" || feature.id === "security") {
                      router.push("/video-door-phone");
                      return;
                    }
                    // Handle IOT navigation
                    if (feature.title === "IOT" || feature.id === "entertainment") {
                      router.push("/legrand-iot");
                      return;
                    }
                    const path = getFeaturePath(feature);
                    if (path && path !== "#") {
                      router.push(path);
                    }
                  }}
                  className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-lg cursor-pointer block"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (feature.id === "abb-fh" || feature.title === "ABB F@H") {
                        router.push("/abb-free-at-home");
                      } else if (feature.title === "Video Door Phone" || feature.id === "security") {
                        router.push("/video-door-phone");
                      } else if (feature.title === "IOT" || feature.id === "entertainment") {
                        router.push("/legrand-iot");
                      } else {
                        const path = getFeaturePath(feature);
                        if (path && path !== "#") {
                          router.push(path);
                        }
                      }
                    }
                  }}
                >
                  <div className="relative h-64 sm:h-72 md:h-[360px]">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="absolute inset-0 h-full w-full object-cover"
                      priority={false}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={72}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white drop-shadow">{feature.title}</h3>
                      <p className="mt-1 text-white/90 max-w-xl hidden sm:block">{feature.description}</p>
                      <div 
                        className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 shadow-md group-hover:shadow-xl transition-all pointer-events-none"
                      >
                        Discover More
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// Memoize component to prevent unnecessary re-renders
export default memo(ModernFeatures)
