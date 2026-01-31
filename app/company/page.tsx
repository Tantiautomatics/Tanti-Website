"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Building2, 
  Users, 
  Briefcase, 
  Target, 
  Zap, 
  Home, 
  Shield, 
  Wind,
  Lightbulb,
  Radio,
  Network,
  Award,
  Mail,
  Phone,
  MapPin,
  CheckCircle2
} from "lucide-react"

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

const coreMetrics = [
  {
    label: "Experience",
    value: "15+",
    unit: "years",
    description: "in electrical and automation contracting",
    icon: Briefcase
  },
  {
    label: "Team",
    value: "150+",
    unit: "professionals",
    description: "design engineers, project managers, technicians",
    icon: Users
  },
  {
    label: "Projects Delivered",
    value: "550+",
    unit: "completed",
    description: "successful project completions",
    icon: Award
  },
  {
    label: "Ongoing Projects",
    value: "112+",
    unit: "active",
    description: "across South India",
    icon: Target
  }
]

const services = [
  {
    title: "Electrical Contracting",
    description: "End-to-end execution of residential, commercial & infrastructure electrical projects",
    icon: Zap,
    details: [
      "Communication wiring",
      "Panel termination",
      "BMS integration"
    ]
  },
  {
    title: "Smart Home & Building Automation",
    description: "Central, retrofit, and hybrid automation systems with leading protocols",
    icon: Home,
    details: [
      "KNX, Legrand IoT, ABB Free@home",
      "Voice control & scenes",
      "Time-based automation"
    ]
  },
  {
    title: "Home Security & Access Control",
    description: "Comprehensive security solutions for complete protection",
    icon: Shield,
    details: [
      "Ajax Systems (burglar alarm)",
      "Yale Digital Locks",
      "CCTV and VDPs"
    ]
  },
  {
    title: "HVAC Automation",
    description: "Advanced HVAC control and integration solutions",
    icon: Wind,
    details: [
      "CoolAutomation integration",
      "Geyser & fan control",
      "Air quality sensors"
    ]
  },
  {
    title: "Lighting & Energy Management",
    description: "Intelligent lighting and energy optimization systems",
    icon: Lightbulb,
    details: [
      "DALI & human-centric lighting",
      "Energy monitoring & LMS",
      "Daylight harvesting"
    ]
  },
  {
    title: "Audio-Visual & Networking",
    description: "Complete AV solutions and network infrastructure",
    icon: Radio,
    details: [
      "Ahuja PA systems",
      "Structured networking",
      "Wi-Fi design"
    ]
  },
  {
    title: "BMS & IoT Integration",
    description: "Building management and IoT platform integration",
    icon: Network,
    details: [
      "KNX, BACnet, Modbus support",
      "BMS dashboards",
      "Apple HomeKit compatibility"
    ]
  }
]

const oemPartners = [
  {
    name: "ABB",
    logo: "/download.png"
  },
  {
    name: "Legrand India",
    logo: "/legrand logo.png"
  },
  {
    name: "KNX Global Brands",
    subtitle: "Gira, Schneider, Jung, Zennio",
    logo: "/KNX_logo.svg.png"
  },
  {
    name: "Ajax Systems",
    logo: "/ajax.png"
  },
  {
    name: "Yale",
    logo: "/yale.jpg"
  },
  {
    name: "Hikvision",
    logo: "/hik vision.png"
  },
  {
    name: "Honeywell",
    logo: "/honey well.png"
  },
  {
    name: "Ahuja",
    logo: "/ahuja.png"
  },
  {
    name: "CoolAutomation",
    logo: "/cool.png"
  },
  {
    name: "NetxAutomation",
    logo: "/netx automation.png"
  },
  {
    name: "Miantic",
    logo: "/miantic.jpg"
  }
]

const whyTanti = [
  "End-to-end design + execution + after-sales",
  "Deep expertise in automation standards (KNX, BACnet, DALI)",
  "Strong focus on customer-centric delivery",
  "Preferred partner for high-end residential projects",
  "Growing aggressively with future-focused, scalable model"
]

// Premium Horizontal Service Card Component
function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const IconComponent = service.icon
  
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="h-full"
    >
      <motion.div
        className="group relative h-full flex items-center gap-6 bg-white rounded-xl border border-gray-200/80 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden px-6 py-5"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -2, borderColor: "rgba(37, 99, 235, 0.3)" }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {/* Accent line on hover */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/0 via-blue-50/0 to-transparent group-hover:from-blue-50/20 group-hover:via-blue-50/10 transition-all duration-300 pointer-events-none" />
        
        {/* Icon Section - Left Anchor */}
        <div className="relative z-10 flex-shrink-0">
          <motion.div
            className={`flex items-center justify-center w-16 h-16 rounded-xl transition-all duration-300 ${
              isHovered ? "bg-blue-600 shadow-lg shadow-blue-600/30" : "bg-gray-50"
            }`}
            animate={{
              backgroundColor: isHovered ? "#2563eb" : "#f9fafb",
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            {IconComponent && React.createElement(IconComponent, {
              className: `w-8 h-8 transition-colors duration-300 ${
                isHovered ? "text-white" : "text-blue-600"
              }`,
              strokeWidth: 2,
              "aria-hidden": "true"
            })}
          </motion.div>
        </div>

        {/* Content Section - Center */}
        <div className="relative z-10 flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-1.5 leading-tight group-hover:text-blue-600 transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3 leading-snug line-clamp-2">
            {service.description}
          </p>
          
          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5">
            {service.details.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200/60 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200 transition-colors duration-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Arrow Indicator - Right */}
        <div className="relative z-10 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative text-white pt-32 pb-52 px-4 overflow-hidden min-h-[90vh]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/premium_photo-1661931749081-23d69ddb62d1.jpg"
            alt="Company Overview Background"
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={90}
          />
        </div>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50 z-[1]"></div>
        <div className="container mx-auto max-w-6xl relative z-[2]">
          <div className="flex justify-center">
            <div className="space-y-8 text-center max-w-4xl">
              <div className="space-y-4">
                <motion.h1 
                  variants={slideInLeft}
                  initial="hidden"
                  animate="visible"
                  className="text-5xl lg:text-6xl font-bold leading-tight text-white"
                >
                  Company Overview
                </motion.h1>
                <motion.h2 
                  variants={slideInRight}
                  initial="hidden"
                  animate="visible"
                  className="text-4xl lg:text-5xl font-bold text-amber-300"
                >
                  Tanti Automatics Pvt Ltd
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
                  Established in 2009, delivering quality, integrated solutions with global brands and a customer-first approach.
                </motion.span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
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
              <div className="relative z-10">
                <span className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 mb-6">
                  About Us
                </span>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Company Overview</h2>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Company Details</h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-3">
                        <Briefcase className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-semibold">Established:</span> 2009 (as an automation design firm)
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Building2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-semibold">Incorporated:</span> Tanti Automatics Pvt Ltd
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-semibold">Head Office:</span><br />
                          107, 4th D Cross Rd, Lal Bahadur Nagar,<br />
                          East of NGEF Layout, Kasturi Nagar,<br />
                          Bengaluru, Karnataka 560043
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Building2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-semibold">Branches:</span> Bengaluru (HO), Hubballi, Mysuru
                        </div>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-semibold">Phone:</span><br />
                          +91 96064 57175<br />
                          +91 8068682201
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-semibold">Email:</span><br />
                          <a href="mailto:mail@tanti.co" className="text-blue-600 hover:underline">mail@tanti.co</a><br />
                          <a href="mailto:projects@tanti.co" className="text-blue-600 hover:underline">projects@tanti.co</a>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Vision</h3>
                    <p className="text-gray-700">
                      10,000 branches globally and 1 million jobs created through "Skillfill" platform by 2030
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Mission</h3>
                    <p className="text-gray-700">
                      Deliver quality, integrated solutions on time with global brands & customer-first approach
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Metrics Section */}
      <section className="pt-6 pb-6 px-4 bg-blue-50">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Core Metrics</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Proven track record of excellence and growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreMetrics.map((metric, index) => {
              const IconComponent = metric.icon
              return (
                <motion.div
                  key={metric.label}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full text-center p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="mb-4">
                      {IconComponent && React.createElement(IconComponent, {
                        className: "w-12 h-12 text-blue-600 mx-auto",
                        strokeWidth: 2
                      })}
                    </div>
                    <div className="mb-2">
                      <span className="text-4xl font-bold text-gray-900">{metric.value}</span>
                      <span className="text-lg text-gray-600 ml-2">{metric.unit}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{metric.label}</h3>
                    <p className="text-sm text-gray-600">{metric.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Section - Premium Horizontal Layout */}
      <section className="pt-6 pb-6 px-4 bg-blue-50">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Services Offered</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Turnkey smart building solutions covering all aspects of automation and electrical contracting
            </p>
          </motion.div>

          {/* Premium Horizontal Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 services-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* OEM Partnerships Section - Horizontal Logo Strip */}
      <section className="pt-12 pb-16 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">OEM Partnerships</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Working directly or through authorized partners with leading global brands
            </p>
          </motion.div>

          {/* Horizontal Logo Strip */}
          <div className="relative">
            {/* Gradient fade edges for desktop */}
            <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none" />
            <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none" />
            
            {/* Horizontal scroll container */}
            <div className="overflow-x-auto overflow-y-hidden scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0 py-4">
              <div className="flex items-center justify-center gap-10 lg:gap-16 min-w-max lg:min-w-0 lg:flex-wrap lg:justify-center">
                {oemPartners.map((partner, index) => (
                  <motion.div
                    key={partner.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    className="group flex-shrink-0 flex items-center justify-center cursor-pointer"
                  >
                    <div className="relative h-10 sm:h-12 lg:h-14 w-auto flex items-center justify-center px-2 lg:px-4">
                      <div className="logo-grayscale group-hover:logo-color">
                        <Image
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          width={140}
                          height={56}
                          className="h-full w-auto object-contain"
                          sizes="(max-width: 640px) 100px, (max-width: 1024px) 120px, 140px"
                          onError={(e) => {
                            e.currentTarget.src = '/placeholder-logo.png'
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
