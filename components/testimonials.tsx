"use client"

import React, { useEffect } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

export default function ModernTestimonials() {
  const testimonials = [
    {
      quote:
        "Tanti's automation has truly changed our life. Now, we have complete freedom to control any device from anywhere. You can always trust Tanti's services. 100% recommended from my side.",
      author: "Veena Ashok",
      role: "Client",
      avatar: "/tanti/clientspeak1.png",
      company: "Mysore",
      rating: 5,
    },
    {
      quote:
        "Exceptional execution on our smart home. Installation was flawless and support is outstanding.",
      author: "Rajesh Kumar",
      role: "Homeowner",
      avatar: "/tanti/clientspeak1.png",
      company: "Bengaluru",
      rating: 5,
    },
    {
      quote:
        "Energy savings and efficiency improvements have been remarkable. Highly professional team.",
      author: "Priya Sharma",
      role: "Facilities Manager",
      avatar: "/tanti/clientspeak1.png",
      company: "Mumbai",
      rating: 5,
    },
  ]

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 md:py-24 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
      style={{ backgroundColor: '#F5F5F0' }}
    >
      {/* Simplified background - removed expensive blur parallax */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-[50px]" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-amber-500/5 rounded-full blur-[50px]" aria-hidden="true" />

      <div className="container mx-auto px-5 sm:px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 id="testimonials-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-[#3B82F6]">What Our Customers Say</h2>
          <p className="text-base sm:text-lg text-black/70 max-w-2xl mx-auto">Real stories from our clients about the impact of our solutions.</p>
        </motion.div>

        {/* Grid layout */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, idx) => (
            <TiltGlowCard key={t.author} idx={idx} data={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

type Testimonial = {
  quote: string
  author: string
  role: string
  avatar: string
  company: string
  rating: number
}

function TiltGlowCard({ data, idx }: { data: Testimonial; idx: number }) {
  const cardX = useMotionValue(0)
  const cardY = useMotionValue(0)
  // Optimized spring settings for better performance - reduced complexity
  const springX = useSpring(cardX, { stiffness: 150, damping: 20 })
  const springY = useSpring(cardY, { stiffness: 150, damping: 20 })

  // Reduced rotation range for better performance
  const rotateX = useTransform(springY, [-80, 80], [8, -8]) // Reduced from 15/-15
  const rotateY = useTransform(springX, [-80, 80], [-8, 8]) // Reduced from 15/-15

  // Throttled mouse move handler for better performance
  const rafRef = React.useRef<number | null>(null)
  const elementRef = React.useRef<HTMLDivElement | null>(null)
  
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) return
    
    // Store reference to currentTarget and event data before RAF
    const target = e.currentTarget
    if (!target) return
    
    // Store element reference and event coordinates
    elementRef.current = target
    const clientX = e.clientX
    const clientY = e.clientY
    
    rafRef.current = requestAnimationFrame(() => {
      // Check if element still exists and is mounted
      const element = elementRef.current
      if (!element) {
        rafRef.current = null
        return
      }
      
      try {
        const rect = element.getBoundingClientRect()
        const relX = clientX - rect.left - rect.width / 2
        const relY = clientY - rect.top - rect.height / 2
        cardX.set(Math.max(-80, Math.min(80, relX / 3)))
        cardY.set(Math.max(-80, Math.min(80, relY / 3)))
      } catch (error) {
        // Element was unmounted, silently fail
      }
      
      rafRef.current = null
    })
  }

  const handleLeave = () => {
    cardX.set(0)
    cardY.set(0)
  }
  
  // Cleanup RAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      elementRef.current = null
    }
  }, [])

  return (
    <motion.article
      ref={elementRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.3, delay: idx * 0.05 }} // Reduced duration and delay
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group rounded-2xl border border-gray-200 bg-white p-6 overflow-hidden"
    >
      {/* Removed floating quote mark parallax - expensive animation */}

      {/* Removed cursor-follow glow - expensive blur animation */}

      {/* Author Info */}
      <div className="mb-4" style={{ transform: "translateZ(30px)" }}>
        <h4 className="font-semibold text-black leading-tight">{data.author}</h4>
        <p className="text-sm text-black/60">{data.role} • {data.company}</p>
      </div>

      <p className="text-black/90" style={{ transform: "translateZ(20px)" }}>“{data.quote}”</p>

      {/* Underline accent */}
      <div className="mt-4 h-px w-16 bg-gradient-to-r from-blue-500 to-cyan-500" aria-hidden="true" />

      {/* Hover ring */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 group-hover:ring-blue-300/60 transition-all" />
    </motion.article>
  )
}

