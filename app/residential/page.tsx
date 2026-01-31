"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Home, 
  Lightbulb, 
  Thermometer, 
  Blinds, 
  Shield, 
  DoorOpen, 
  Music, 
  Zap,
  Cpu,
  Building2,
  Wrench,
  Star,
  Building,
  Landmark,
  KeyRound,
  Users,
  Wind,
  Camera,
  Radio,
  Battery,
  Droplet,
  Network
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

type Capability = {
  title: string
  description: string
  icon: React.ElementType
  highlights: string[]
}

const coreCapabilities: Capability[] = [
  {
    title: "Centralized Home Control",
    description: "Control lighting, climate, curtains, security, and AV from a single interface—app, touch panel, or voice.",
    icon: Home,
    highlights: [
      "Unified system control",
      "Scene-based automation (Morning, Movie, Away, Night)",
      "Simple and intuitive operation"
    ]
  },
  {
    title: "Smart Lighting & Scene Control",
    description: "Intelligent lighting that adapts to your lifestyle and saves energy.",
    icon: Lightbulb,
    highlights: [
      "Dimming & scheduled lighting",
      "Motion-based automation",
      "Mood and scene creation"
    ]
  },
  {
    title: "Intelligent Climate & HVAC Control",
    description: "Smart temperature control for personalized comfort and efficiency.",
    icon: Thermometer,
    highlights: [
      "VRV / VRF & split AC integration",
      "Room-wise temperature zoning",
      "Occupancy-based control"
    ]
  },
  {
    title: "Curtains, Blinds & Shading",
    description: "Automated shading for comfort, privacy, and energy efficiency.",
    icon: Blinds,
    highlights: [
      "Motorized curtains & blinds",
      "Schedule & daylight-based control",
      "Integrated with lighting scenes"
    ]
  },
  {
    title: "Residential Security & Safety",
    description: "Advanced security systems for complete home protection.",
    icon: Shield,
    highlights: [
      "Video door phones & access control",
      "CCTV & intrusion detection",
      "Emergency and panic alerts"
    ]
  },
  {
    title: "Smart Door & Entry Systems",
    description: "Secure, convenient access with smart entry solutions.",
    icon: DoorOpen,
    highlights: [
      "Smart locks (mobile, keypad, RFID)",
      "Visitor monitoring",
      "Remote access control"
    ]
  },
  {
    title: "Audio-Visual & Entertainment",
    description: "Seamless control of home entertainment systems.",
    icon: Music,
    highlights: [
      "Multi-room audio",
      "Home theatre automation",
      "Centralized AV control"
    ]
  },
  {
    title: "Energy Monitoring & Efficiency",
    description: "Monitor, manage, and optimize energy usage in real time.",
    icon: Zap,
    highlights: [
      "Live energy consumption tracking",
      "Load scheduling & optimization",
      "Reduced power wastage"
    ]
  }
]

const technologyPlatforms = [
  {
    category: "Lighting Automation",
    technology: "Dimming, scenes, motion, schedules",
    protocols: "KNX, DALI, Legrand IoT, ABB Free@Home, Zigbee",
    icon: Lightbulb
  },
  {
    category: "HVAC Control",
    technology: "AC, Geyser, Fan, Fresh Air",
    protocols: "KNX, CoolAutomation, Modbus, BACnet",
    icon: Wind
  },
  {
    category: "Curtain/Gate Control",
    technology: "Motorized, timed, scene-based",
    protocols: "KNX, Z-Wave, ABB Free@Home, Legrand IoT",
    icon: Blinds
  },
  {
    category: "Security & Surveillance",
    technology: "CCTV, VDP, Digital Locks, Sensors",
    protocols: "Ajax, Hikvision, Yale, ONVIF, Z-Wave, Wi-Fi",
    icon: Camera
  },
  {
    category: "AV/Home Theatre",
    technology: "Zonal audio, theatre control",
    protocols: "RTI, IP/IR-based, KNX, Miantic, AirPlay",
    icon: Radio
  },
  {
    category: "Energy Management",
    technology: "Circuit-level monitoring, load mgmt",
    protocols: "KNX, Modbus, M-Bus",
    icon: Battery
  },
  {
    category: "Water Management",
    technology: "Pump, tank, irrigation automation",
    protocols: "KNX, Modbus, Dry Contact",
    icon: Droplet
  },
  {
    category: "Networking",
    technology: "Wi-Fi, structured cabling, PBX",
    protocols: "TCP/IP, PoE, Wi-Fi 6",
    icon: Network
  }
]

const applications = [
  {
    title: "Luxury apartments",
    icon: Building
  },
  {
    title: "Independent villas",
    icon: Home
  },
  {
    title: "Premium residences",
    icon: Landmark
  },
  {
    title: "Gated communities",
    icon: Users
  }
]

// Capability Card Component
function CapabilityCard({ capability, index }: { capability: Capability; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const IconComponent = capability.icon
  
  if (!IconComponent) {
    return null
  }
  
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
              Residential
            </span>
          </div>

          {/* Icon Section */}
          <div className="mb-6">
            <motion.div
              className={`inline-flex items-center justify-center w-16 h-16 rounded-xl transition-all duration-300 ${
                isHovered ? "bg-blue-600 shadow-lg shadow-blue-500/50" : "bg-blue-50"
              }`}
              animate={{
                backgroundColor: isHovered ? "#2563eb" : "#eff6ff",
                scale: isHovered ? 1.05 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              {IconComponent && React.createElement(IconComponent, {
                className: `w-8 h-8 transition-colors duration-300 ${
                  isHovered ? "text-white" : "text-blue-600"
                }`,
                strokeWidth: 2.5,
                "aria-hidden": "true"
              })}
            </motion.div>
          </div>

          {/* Title */}
          <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3 leading-tight">
            {capability.title}
          </h3>

          {/* Description */}
          <p className="text-sm lg:text-base text-gray-600 mb-6 leading-relaxed line-clamp-2">
            {capability.description}
          </p>

          {/* Highlights List */}
          <div className="flex-1 min-h-0">
            <ul className="space-y-2.5">
              {capability.highlights.map((item, idx) => (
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

export default function ResidentialPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative text-white pt-32 pb-52 px-4 overflow-hidden min-h-[90vh]"
        style={{
          backgroundImage: 'url(/Res.jpg)',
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
                  Residential Automation
                </motion.h1>
                <motion.h2 
                  variants={slideInRight}
                  initial="hidden"
                  animate="visible"
                  className="text-4xl lg:text-5xl font-bold text-amber-300"
                >
                  Intelligent automation designed for modern living.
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
                  Smart home solutions that enhance comfort, security, energy efficiency, and everyday convenience.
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
                  <Link href="/contact">Get Started</Link>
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
                  Smart Home Solutions
                </span>
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Core Residential Capabilities</h2>
                <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
                  Comprehensive automation solutions designed to enhance your living experience with intelligent control, energy efficiency, and seamless integration.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section className="pt-6 pb-6 px-4 bg-gray-50/50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {coreCapabilities.map((capability, index) => (
              <CapabilityCard
                key={capability.title}
                capability={capability}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Platform Section */}
      <section className="pt-6 pb-6 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Technology & Platform</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Reliable, scalable, and future-ready automation systems.
            </p>
          </motion.div>

          {/* Technology Table - Desktop View */}
          <div className="hidden lg:block overflow-x-auto">
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden relative"
            >
              {/* Subtle blue gradient background */}
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-2xl" />
              <div className="relative z-10">
              <table className="w-full">
                <thead className="bg-blue-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 uppercase tracking-wider">Technology</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 uppercase tracking-wider">Protocols Used</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {technologyPlatforms.map((platform, index) => (
                    <motion.tr
                      key={platform.category}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-blue-50/50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          {platform.icon && (
                            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                              {React.createElement(platform.icon, {
                                className: "w-5 h-5 text-blue-600",
                                strokeWidth: 2,
                                "aria-hidden": "true"
                              })}
                            </div>
                          )}
                          <span className="text-sm font-semibold text-gray-900">{platform.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-700">{platform.technology}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{platform.protocols}</span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
              </div>
            </motion.div>
          </div>

          {/* Technology Cards - Mobile/Tablet View */}
          <div className="lg:hidden grid md:grid-cols-2 gap-4">
            {technologyPlatforms.map((platform, index) => (
              <motion.div
                key={platform.category}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition-shadow p-5 relative overflow-hidden"
              >
                {/* Subtle blue gradient background */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-xl" />
                <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    {platform.icon && React.createElement(platform.icon, {
                      className: "w-5 h-5 text-blue-600",
                      strokeWidth: 2,
                      "aria-hidden": "true"
                    })}
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">{platform.category}</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Technology:</span>
                    <p className="text-sm text-gray-700 mt-1">{platform.technology}</p>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Protocols:</span>
                    <p className="text-sm text-gray-600 mt-1">{platform.protocols}</p>
                  </div>
                </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Residential Applications Section */}
      <section className="pt-6 pb-6 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Residential Applications</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Solutions tailored for every residential environment.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((app, index) => {
              const IconComponent = app.icon
              return (
                <motion.div
                  key={app.title}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full text-center p-6 shadow-md hover:shadow-lg transition-shadow group relative overflow-hidden">
                    {/* Subtle blue gradient background */}
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-xl" />
                    <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl bg-blue-50 group-hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center mx-auto mb-4">
                      {IconComponent && React.createElement(IconComponent, {
                        className: "w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300",
                        strokeWidth: 2,
                        "aria-hidden": "true"
                      })}
                    </div>
                    <p className="text-gray-900 font-semibold text-lg">{app.title}</p>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

    </div>
  )
}

