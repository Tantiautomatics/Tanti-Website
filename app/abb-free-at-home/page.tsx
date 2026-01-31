"use client"

import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Home, Zap, Shield, Phone, Building2, Wifi, Lock, Smartphone, Rocket, DollarSign, Plug, Lightbulb, Blinds, Music, Video, Palette } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ABBFreeAtHomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Animation variants - optimized for performance with reduced motion support
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  
  const cardVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } }
  }

  const slideInLeft = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 },
    visible: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
  }

  const slideInRight = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 },
    visible: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
  }

  const fadeIn = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 },
    visible: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
  }

  const freeAtHomeFeatures = [
    {
      title: "Elegant Control",
      description: "Beautiful switches and intuitive app interface",
      icon: Smartphone
    },
    {
      title: "Faster Deployment",
      description: "Quick installation and setup process",
      icon: Rocket
    },
    {
      title: "Excellent Value",
      description: "Cost-effective solution for apartments and villas",
      icon: DollarSign
    },
    {
      title: "Local Operation",
      description: "Works reliably even without internet",
      icon: Plug
    }
  ]

  const knxFeatures = [
    {
      title: "Unlimited Customization",
      description: "Complete flexibility for complex projects",
      icon: "⚙️"
    },
    {
      title: "Multi-Brand Integration",
      description: "Works with multiple manufacturers",
      icon: "🏢"
    },
    {
      title: "Long-Term Flexibility",
      description: "Future-proof technology for large villas",
      icon: "🛡️"
    },
    {
      title: "Local Operation",
      description: "Works reliably even without internet",
      icon: "🔌"
    }
  ]

  const comparisonPoints = [
    {
      aspect: "Best For",
      freeAtHome: "Apartments and villas",
      knx: "Large villas and complex projects"
    },
    {
      aspect: "Deployment",
      freeAtHome: "Faster installation",
      knx: "More comprehensive setup"
    },
    {
      aspect: "Customization",
      freeAtHome: "Elegant pre-configured solutions",
      knx: "Unlimited customization options"
    },
    {
      aspect: "Integration",
      freeAtHome: "ABB ecosystem",
      knx: "Multi-brand integration"
    },
    {
      aspect: "Value",
      freeAtHome: "Excellent value proposition",
      knx: "Premium long-term investment"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section - Version 2.0 - Fixed className hydration mismatch */}
      <section className="relative py-24 px-4 text-white overflow-hidden min-h-[600px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/promo-image-alt.png"
            alt="Luxury smart home automation background"
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={72}
            loading="eager"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
          />
        </div>
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30 z-[1]" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="visible"
              animate="visible"
              variants={fadeIn}
            >
              <Badge className="mb-6 bg-white/20 text-white border-white/30">
                <Home className="w-4 h-4 mr-2" />
                Smart Home Solutions
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                ABB Free@home® Smart Home Solutions
              </h1>
              
              <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed drop-shadow-lg">
                At Tanti Automatics, we design and deliver premium smart home systems using KNX and ABB Free@home—chosen carefully based on your project needs.
              </p>
            </motion.div>

            <motion.div
              initial="visible"
              animate="visible"
              variants={fadeIn}
              className="relative"
            >
              <div className="relative rounded-lg overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="p-6">
                  <p className="text-white text-lg font-medium text-center">Luxury smart home automation by Tanti Automatics</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="visible"
            whileInView={mounted ? "visible" : "visible"}
            variants={fadeIn}
            viewport={{ once: true }}
            className="text-center space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
              We Don&apos;t Push Technology Blindly
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              We design what fits—technically, financially, and long term.
            </p>
            <div className="pt-8 space-y-6 text-left">
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>ABB Free@home®</strong> is ideal for apartments and villas, offering elegant control of lighting, blinds, climate, and scenes with faster deployment and excellent value.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>KNX</strong> is best suited for large villas and complex projects where unlimited customization, multi-brand integration, and long-term flexibility are essential.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-medium">
                Both systems work locally, remain reliable even without internet, and deliver a seamless smart living experience.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Integrations & Ecosystem Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="visible"
            whileInView={mounted ? "visible" : "visible"}
            variants={fadeIn}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
              Integrations & Ecosystem
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ABB Free@home® seamlessly integrates with leading smart home brands and platforms
            </p>
          </motion.div>

          <motion.div
            initial="visible"
            whileInView={mounted ? "visible" : "visible"}
            variants={fadeIn}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-6xl rounded-lg overflow-hidden shadow-xl bg-gray-50">
              <div className="relative w-full h-auto">
                <Image
                  src="/abb f@hhhh).png"
                  alt="ABB Free@home integrations and ecosystem diagram"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-contain"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 80vw"
                  quality={72}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABB Free@Home Solutions Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="visible"
            whileInView={mounted ? "visible" : "visible"}
            variants={fadeIn}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
              ABB Free@Home Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive smart home automation solutions for your every need
            </p>
          </motion.div>

          <motion.div
            initial="visible"
            whileInView={mounted ? "visible" : "visible"}
            variants={fadeIn}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <ul className="space-y-4">
              {[
                {
                  title: "Lighting Solution",
                  description: "Smart lighting control with dimming, scenes, and scheduling"
                },
                {
                  title: "Curtain",
                  description: "Automated curtain and blind control for comfort and privacy"
                },
                {
                  title: "RGB",
                  description: "Color-changing RGB lighting for ambiance and mood setting"
                },
                {
                  title: "Music System",
                  description: "Integrated audio systems with multi-zone control"
                },
                {
                  title: "VDP Integration",
                  description: "Video door phone integration with smart home automation"
                }
              ].map((solution, index) => (
                <motion.li
                  key={solution.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {solution.title}
                    </h3>
                    <p className="text-gray-600">
                      {solution.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
