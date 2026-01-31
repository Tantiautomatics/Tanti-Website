"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { 
  Home, 
  Smartphone, 
  Mic, 
  Zap, 
  Clock, 
  Shield, 
  Wifi,
  Lightbulb,
  Wind,
  Blinds,
  Radio,
  CheckCircle2,
  Building2,
  Cable,
  Video,
  Settings
} from "lucide-react"

const heroVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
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

const keyFeatures = [
  {
    title: "Retrofit-Friendly",
    description: "No need to change internal wiring; easily fits behind existing switchboards",
    icon: Home
  },
  {
    title: "App + Voice Control",
    description: "Control lighting, fans, curtains, and more via smartphone, Alexa, or Google Assistant",
    icon: Smartphone
  },
  {
    title: "Modular Design",
    description: "Seamlessly integrates with Myrius NextGen and Arteor switch ranges",
    icon: Zap
  },
  {
    title: "Scene Creation",
    description: "Customize your environment (e.g., Movie Mode, Night Mode, Away Mode)",
    icon: Lightbulb
  },
  {
    title: "Schedule & Timer Control",
    description: "Automate daily routines with time-based logic",
    icon: Clock
  },
  {
    title: "Energy Efficiency",
    description: "Smart control reduces unnecessary usage of lights and appliances",
    icon: Zap
  },
  {
    title: "Secure & Local Control",
    description: "Operates even without internet once configured",
    icon: Shield
  }
]

const legrandSolutions = [
  {
    title: "Smart Home Automation (IoT)",
    description: "Retrofit-friendly, wireless control using Legrand Netatmo platform",
    details: [
      "App + voice control for lights, fans, curtains, and scenes",
      "Ideal for apartments, villas, and existing homes"
    ],
    icon: Home
  },
  {
    title: "Smart Switches & Accessories",
    description: "Premium ranges like Myrius NextGen and Arteor",
    details: [
      "Compatible with automation, elegant modular designs"
    ],
    icon: Lightbulb
  },
  {
    title: "Structured Cabling & Electrical Protection",
    description: "MCBs, DBs, raceways, floor boxes, and UPS solutions",
    details: [
      "Commercial-grade wiring and power distribution"
    ],
    icon: Cable
  },
  {
    title: "Video Door Phones & Access",
    description: "Touchscreen VDPs integrated with automation and security",
    details: [],
    icon: Video
  },
  {
    title: "End-to-End Execution by Tanti",
    description: "Design, supply, installation, app setup, and after-sales support",
    details: [
      "Direct Legrand India partner for both residential and commercial projects"
    ],
    icon: Settings
  }
]

function FeatureCard({ feature, index }: { feature: typeof keyFeatures[0]; index: number }) {
  const [isHovered, setIsHovered] = React.useState(false)
  const IconComponent = feature.icon

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="group relative h-full flex flex-col bg-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Subtle blue gradient background */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-2xl" />
        
        {/* Card Content */}
        <div className="relative z-10 flex flex-col h-full p-6 lg:p-8">
          {/* Icon Section */}
          <div className="mb-4">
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
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-3 leading-tight">
            {feature.title}
          </h3>

          {/* Description */}
          <p className="text-sm lg:text-base text-gray-600 leading-relaxed flex-grow">
            {feature.description}
          </p>
        </div>

        {/* Enhanced gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/40 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-2xl z-0" />
      </div>
    </motion.div>
  )
}

export default function LegrandIotPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative text-white pt-32 pb-52 px-4 overflow-hidden min-h-[90vh]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/legrand-facebook-meta-pic-1.png"
            alt="Legrand IoT Solutions Background"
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
              <motion.div
                variants={heroVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
                  Legrand IoT Solutions
                </h1>
                <h2 className="text-4xl lg:text-5xl font-bold text-amber-300">
                  Smart. Seamless. Stylish.
                </h2>
              </motion.div>
              <motion.div
                variants={heroVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2 }}
                className="text-xl text-white max-w-3xl mx-auto"
              >
                <p className="mb-4">
                  Tanti Automatics is a direct partner for Legrand India, delivering integrated Legrand IoT-based smart home solutions across South India.
                </p>
                <p className="text-lg text-white/90">
                  Elegant, app-enabled smart automation platform designed for modern homes and retrofit projects.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Legrand IoT Section */}
      <section className="pt-12 pb-6 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Why Legrand IoT?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Legrand IoT is an elegant, app-enabled smart automation platform designed for <strong>modern homes and retrofit projects</strong>. It combines <strong>wireless convenience</strong>, <strong>stylish design</strong>, and <strong>intelligent control</strong>, making it ideal for apartments, villas, and existing homes that need automation <strong>without rewiring</strong>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="pt-6 pb-6 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Key Features</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed for modern smart homes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Legrand Solutions Section */}
      <section className="pt-6 pb-12 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Legrand Solutions by Tanti Automatics</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Key Highlights
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {legrandSolutions.map((solution, index) => {
              const IconComponent = solution.icon
              return (
                <motion.div
                  key={solution.title}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative h-full flex flex-col bg-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Subtle blue gradient background */}
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-2xl" />
                  
                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col h-full p-6 lg:p-8">
                    {/* Icon Section */}
                    <div className="mb-4">
                      <motion.div
                        className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-blue-50 transition-all duration-300 group-hover:bg-blue-600 group-hover:shadow-lg group-hover:shadow-blue-500/50"
                        whileHover={{ scale: 1.05 }}
                      >
                        {IconComponent && React.createElement(IconComponent, {
                          className: "w-8 h-8 transition-colors duration-300 text-blue-600 group-hover:text-white",
                          strokeWidth: 2.5,
                          "aria-hidden": "true"
                        })}
                      </motion.div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3 leading-tight">
                      {solution.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm lg:text-base text-gray-600 mb-4 leading-relaxed">
                      {solution.description}
                    </p>

                    {/* Details List */}
                    {solution.details.length > 0 && (
                      <div className="flex-1 min-h-0">
                        <ul className="space-y-2">
                          {solution.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                              <span className="flex-1">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Enhanced gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/40 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-2xl z-0" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
