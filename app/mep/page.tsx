"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Fan, Zap, Droplet, Shield, Building2, Radio } from "lucide-react"
import { useState } from "react"

const heroVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
}

const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.8, 
      ease: "easeOut" as const
    } 
  }
}

const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.8, 
      ease: "easeOut" as const,
      delay: 0.2
    } 
  }
}

const slideInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: "easeOut" as const
    } 
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: "easeOut" as const 
    } 
  }
}

type MEPService = {
  title: string
  description: string
  services: string[]
  icon: React.ElementType
}

const mepServices: MEPService[] = [
  {
    title: "Mechanical (HVAC)",
    description: "High-performance HVAC systems designed for efficiency, comfort, and reliability.",
    services: [
      "Centralized & decentralized air-conditioning systems",
      "Chiller plants (Water-cooled, Air-cooled, Hybrid)",
      "VRF / VRV systems",
      "Basement jet ventilation & kitchen exhaust systems",
      "Heat recovery & evaporative cooling",
      "District cooling & thermal energy storage",
      "HVAC automation integrated with BMS"
    ],
    icon: Fan
  },
  {
    title: "Electrical (HT & LT)",
    description: "Robust electrical infrastructure engineered for safety and scalability.",
    services: [
      "HT & LT power distribution",
      "Substations & captive power generation",
      "Lighting design & lighting management systems",
      "Raw & essential power systems",
      "Earthing & lightning protection",
      "Energy-efficient electrical automation"
    ],
    icon: Zap
  },
  {
    title: "Plumbing & Public Health Engineering (PHE)",
    description: "Reliable water and drainage systems designed to meet code and performance standards.",
    services: [
      "Internal & external plumbing systems",
      "Water supply & drainage design",
      "Rainwater harvesting systems",
      "STP / WTP / OH tank systems",
      "Utility infrastructure planning"
    ],
    icon: Droplet
  },
  {
    title: "Fire & Life Safety",
    description: "Code-compliant fire protection systems ensuring life safety and asset protection.",
    services: [
      "Fire fighting systems (hydrants, sprinklers, fire pumps)",
      "Fire alarm systems",
      "Life safety planning & compliance",
      "Integration with BMS & ELV systems"
    ],
    icon: Shield
  },
  {
    title: "Building Management & Automation",
    description: "Smart building solutions that enhance efficiency, control, and sustainability.",
    services: [
      "Building Management System (BMS) design",
      "Lighting Management Systems (LMS)",
      "Energy metering & energy management",
      "KNX-based smart building solutions",
      "PLC & SCADA-based customized automation",
      "Integration with HVAC, electrical & fire systems"
    ],
    icon: Building2
  },
  {
    title: "ELV & Low Voltage Systems",
    description: "Integrated low-voltage solutions for security, communication, and control.",
    services: [
      "Fire alarm systems",
      "Access control & security systems",
      "CCTV surveillance",
      "Door interlock systems",
      "Public address systems",
      "Voice & data networking"
    ],
    icon: Radio
  }
]

// Premium Service Card Component
function ServiceCard({ service, index }: { service: MEPService; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full"
    >
      <motion.div
        className="group relative h-full flex flex-col bg-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Subtle blue gradient background */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-2xl" />
        
        {/* Card Content */}
        <div className="relative z-10 flex flex-col h-full p-6 lg:p-8">
          {/* Blue Badge Accent */}
          <div className="mb-4">
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              MEP Service
            </span>
          </div>

          {/* Icon Section */}
          <div className="mb-6">
            <motion.div
              className={`inline-flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                isHovered ? "bg-blue-600" : "bg-gray-100"
              }`}
              animate={{
                backgroundColor: isHovered ? "#2563eb" : "#f3f4f6",
              }}
              transition={{ duration: 0.3 }}
            >
              {React.createElement(service.icon, {
                className: `w-6 h-6 transition-colors duration-300 ${
                  isHovered ? "text-white" : "text-blue-600"
                }`,
                strokeWidth: 2,
                "aria-hidden": "true"
              })}
            </motion.div>
          </div>

          {/* Title */}
          <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3 leading-tight">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm lg:text-base text-gray-600 mb-6 leading-relaxed line-clamp-2">
            {service.description}
          </p>

          {/* Services List - Scrollable */}
          <div className="flex-1 min-h-0">
            <ul className="space-y-2.5 h-full overflow-y-auto max-h-[200px] pr-2 custom-scrollbar">
              {service.services.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                  <span className="text-blue-600 mt-1.5 font-semibold flex-shrink-0">•</span>
                  <span className="flex-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Enhanced gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/40 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-2xl z-0" />
      </motion.div>
    </motion.div>
  )
}

const industries = [
  {
    title: "Healthcare facilities & hospitals",
    description: "Critical MEP systems for medical environments",
    image: "/Types-of-Hospitals-2.jpg"
  },
  {
    title: "Commercial & IT parks",
    description: "Scalable solutions for large commercial developments",
    image: "/Results_bg.jpg"
  },
  {
    title: "Residential developments & villas",
    description: "Tailored MEP designs for luxury living",
    image: "/Adarsh-Tranqville.jpeg"
  },
  {
    title: "Green & sustainable buildings",
    description: "Energy-efficient and eco-friendly MEP solutions",
    image: "/WhatsApp Image 2026-01-16 at 3.52.20 PM.jpeg"
  }
]

const whyChoosePoints = [
  {
    title: "Proven Expertise",
    description: "Years of experience delivering complex MEP projects"
  },
  {
    title: "Future-Ready Engineering",
    description: "Designs that adapt and scale with your building needs"
  },
  {
    title: "Tailored Solutions",
    description: "Never one-size-fits-all — customized for each project"
  },
  {
    title: "Collaborative Approach",
    description: "Close partnership with architects, developers, and facility teams"
  }
]

export default function MEPPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative text-white pt-32 pb-52 px-4 overflow-hidden min-h-[90vh]"
        style={{
          backgroundImage: 'url(/mep-2-850x450.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex justify-center">
            <div className="space-y-8 text-center max-w-4xl">
              <div className="space-y-4">
                <motion.h1 
                  variants={slideInLeft}
                  initial="hidden"
                  animate="visible"
                  className="text-5xl lg:text-6xl font-bold leading-tight text-white"
                >
                  MEP Consultancy Services
                </motion.h1>
                <motion.h2 
                  variants={slideInRight}
                  initial="hidden"
                  animate="visible"
                  className="text-4xl lg:text-5xl font-bold text-amber-300"
                >
                  Smart. Efficient. Reliable Building Systems
                </motion.h2>
              </div>
              <motion.div 
                variants={slideInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 }}
                className="text-xl text-white max-w-3xl mx-auto space-y-4"
              >
                <motion.span 
                  className="block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  We deliver end-to-end MEP consultancy focused on comfort, safety, energy efficiency, and long-term operational performance.
                </motion.span>
                <motion.span 
                  className="block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  Our designs are tailored — never one-size-fits-all — and developed through close collaboration with architects, developers, and facility teams.
                </motion.span>
              </motion.div>
              <motion.div 
                variants={slideInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1.0 }}
                className="flex justify-center"
              >
                <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
                  <Link href="/contact">Let's Build Smarter</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="pt-12 pb-6 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-6"
          >
            <div className="relative mx-auto max-w-5xl rounded-[32px] border border-slate-200 bg-white/95 shadow-[0_12px_60px_rgba(15,23,42,0.08)] px-6 py-10 sm:px-12 sm:py-12">
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),transparent_55%)] opacity-80 rounded-[32px]" />
              <div className="relative z-10 text-center">
                <span className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 mb-6">
                  Comprehensive MEP Solutions
                </span>
                <h2 className="text-4xl font-bold text-slate-900 mb-4">End-to-End MEP Consultancy</h2>
                <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
                  From initial design to long-term operational support, we provide comprehensive MEP consultancy services that ensure your building systems deliver optimal performance, efficiency, and reliability.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MEP Services Grid */}
      <section className="pt-6 pb-6 px-4 bg-gray-50/50">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">Our MEP Services</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive mechanical, electrical, and plumbing solutions tailored to your building's unique requirements.
            </p>
          </motion.div>

          {/* Premium Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {mepServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="pt-6 pb-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              MEP solutions across diverse building types and scales.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="h-full shadow-lg overflow-hidden">
                  <div className="aspect-[16/9] bg-gray-100 overflow-hidden relative h-64 w-full">
                    <Image 
                      src={industry.image} 
                      alt={industry.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {industry.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {industry.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Tanti Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Why Choose Tanti Automatics</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven expertise combined with future-ready engineering.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoosePoints.map((point, index) => (
              <motion.div
                key={point.title}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="h-full shadow-md hover:shadow-xl transition-shadow duration-300 text-center p-6">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-blue-600 mb-3">
                      {point.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      {point.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

