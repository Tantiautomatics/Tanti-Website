"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { 
  Lightbulb, 
  Wind, 
  Blinds, 
  Shield, 
  Radio, 
  Battery, 
  Network,
  Building2,
  Zap,
  Camera,
  Music,
  Cpu
} from "lucide-react"

const heroVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.3, 
      ease: "easeOut" as const 
    } 
  }
}

type Product = {
  id: number
  name: string
  description: string
  brand: string
  category: string
  icon: React.ElementType
  image?: string
}

const residentialProducts: Product[] = [
  // Lighting Automation
  {
    id: 1,
    name: "ABB Dimming Actuator, 4-fold (UD/S 4.210.2)",
    description: "Multi-zone dimming for warm, ambient lighting control in premium homes.",
    brand: "ABB",
    category: "Lighting Automation",
    icon: Lightbulb,
    image: "/abb-sd_s_4_16_1-schalt-ns6502760_01 dimmer.jpg"
  },
  {
    id: 2,
    name: "Legrand Myrius NextGen Smart Switches",
    description: "App- and voice-controlled retrofit switches with sleek modular design.",
    brand: "Legrand IoT",
    category: "Lighting Automation",
    icon: Lightbulb,
    image: "/Legrand Myrius NextGen Pearl Champagne Plate.png"
  },
  {
    id: 3,
    name: "Zennio Lumento X4 RGBW Dimmer",
    description: "Control RGBW lighting with color scenes and KNX compatibility.",
    brand: "Zennio",
    category: "Lighting Automation",
    icon: Lightbulb,
    image: "/zennio.png"
  },
  // HVAC Control
  {
    id: 4,
    name: "CoolAutomation CoolMasterNet",
    description: "Universal gateway to automate VRF/VRV AC systems via BMS or app.",
    brand: "CoolAutomation",
    category: "HVAC Control",
    icon: Wind,
    image: "/CO-COOLMASTER-easy_set_up.jpeg"
  },
  {
    id: 5,
    name: "ABB Room Controller Tenton® 6.0",
    description: "Touch thermostat with CO₂, humidity, and temperature sensors.",
    brand: "ABB",
    category: "HVAC Control",
    icon: Wind,
    image: "/tenton.jpg"
  },
  // Curtain & Gate Automation
  {
    id: 6,
    name: "ABB Blind/Shutter Actuator (JA/S 4.230.2.1)",
    description: "Automates motorized curtains, blinds, or rolling shutters via KNX.",
    brand: "ABB",
    category: "Curtain & Gate Automation",
    icon: Blinds,
    image: "/abb-jra-s4-230-5-1-blind-roller-shutter-act-travel-det-4-f-230-v-ac-man-op-mdrc-500x500.webp"
  },
  {
    id: 7,
    name: "Legrand Netatmo Curtain Module",
    description: "Wireless module to automate curtains and blinds, ideal for retrofits.",
    brand: "Legrand IoT",
    category: "Curtain & Gate Automation",
    icon: Blinds,
    image: "/net module.jpg"
  },
  // Security & Access
  {
    id: 8,
    name: "Ajax Hub 2 Plus",
    description: "Advanced wireless security hub with mobile alerts and visual verification.",
    brand: "Ajax Systems",
    category: "Security & Access",
    icon: Shield,
    image: "/ajax hub .jpg"
  },
  {
    id: 9,
    name: "Yale YDM 7116 Smart Lock",
    description: "Biometric, PIN, and RFID access with Bluetooth app connectivity.",
    brand: "Yale",
    category: "Security & Access",
    icon: Shield,
    image: "/yale1.jpg"
  },
  {
    id: 10,
    name: "Hikvision DS-KH6320-WTE1 VDP",
    description: "IP Video Door Phone with touch panel and remote mobile access.",
    brand: "Hikvision",
    category: "Security & Access",
    icon: Camera,
    image: "/hik ds.jpg"
  },
  // Audio/Visual
  {
    id: 11,
    name: "Miantic AV Controller",
    description: "IR and IP control of home theatre and AV setups integrated into scenes.",
    brand: "Miantic",
    category: "Audio/Visual",
    icon: Radio,
    image: "/miantic av.jpg"
  },
  {
    id: 12,
    name: "Ahuja DPA-770 Zonal Amplifier",
    description: "Ideal for zonal audio and PA systems in villas or independent homes.",
    brand: "Ahuja",
    category: "Audio/Visual",
    icon: Music,
    image: "/ahuja dpa.jpg"
  },
  // Energy Management
  {
    id: 13,
    name: "ABB Energy Meter B23 212-100",
    description: "Three-phase energy meter with Modbus communication for real-time data.",
    brand: "ABB",
    category: "Energy Management",
    icon: Battery,
    image: "/ABB energy.jpg"
  },
  {
    id: 14,
    name: "Zennio KNX Load Control Module (SC8)",
    description: "Automates up to 8 loads with manual override and energy-saving logic.",
    brand: "Zennio",
    category: "Energy Management",
    icon: Battery,
    image: "/zennio load control.png"
  },
  // Networking & Control
  {
    id: 15,
    name: "ABB Tacteo Glass Touch Panel",
    description: "Customizable capacitive touch panel for lighting, HVAC, and scenes.",
    brand: "ABB",
    category: "Networking & Control",
    icon: Network,
    image: "/ABB TActeao glass control.jpg"
  },
  {
    id: 16,
    name: "UniFi U6-Lite Wi-Fi 6 AP",
    description: "High-speed access point for seamless connectivity across smart devices.",
    brand: "Ubiquiti",
    category: "Networking & Control",
    icon: Network,
    image: "/unifi.jpg"
  }
]

const commercialProducts: Product[] = [
  // Building Management & Energy
  {
    id: 17,
    name: "ABB Cylon BACnet BMS Controller (ASPECT®)",
    description: "Complete building management controller supporting BACnet/IP.",
    brand: "ABB Cylon",
    category: "Building Management & Energy",
    icon: Building2,
    image: "/abb cylon.jpg"
  },
  {
    id: 18,
    name: "NetxAutomation OPC Server & Visualizations",
    description: "Smart visual dashboards and protocols for multi-building BMS control.",
    brand: "NetxAutomation",
    category: "Building Management & Energy",
    icon: Cpu,
    image: "/netx server.jpg"
  },
  {
    id: 19,
    name: "ABB B23/B24 Energy Meters",
    description: "High-precision meters for commercial panels and EMS integration.",
    brand: "ABB",
    category: "Building Management & Energy",
    icon: Battery,
    image: "/abb b23.jpg"
  },
  // HVAC & Ventilation
  {
    id: 20,
    name: "CoolAutomation Pro Gateway",
    description: "Cloud and API-based gateway for managing large HVAC VRF/VRV systems remotely.",
    brand: "CoolAutomation",
    category: "HVAC & Ventilation",
    icon: Wind,
    image: "/pro gateway.jpg"
  },
  {
    id: 21,
    name: "KNX CO₂ + VOC Sensor (Theben AMUN 716 S KNX)",
    description: "Monitors indoor air quality and integrates with HVAC/BMS systems.",
    brand: "Theben",
    category: "HVAC & Ventilation",
    icon: Wind,
    image: "/co2+voc.jpg"
  },
  // Access & Surveillance
  {
    id: 22,
    name: "Hikvision Face Recognition Terminal",
    description: "Touchless access control with facial and RFID authentication.",
    brand: "Hikvision",
    category: "Access & Surveillance",
    icon: Camera,
    image: "/hik face.jpg"
  },
  {
    id: 23,
    name: "ABB Welcome IP Panel (Commercial Entry System)",
    description: "Modular video door and access control system for large complexes.",
    brand: "ABB",
    category: "Access & Surveillance",
    icon: Shield,
    image: "/abb welcome ip.jpg"
  },
  // PA & Audio Solutions
  {
    id: 24,
    name: "Ahuja CMD-5200 Conference System",
    description: "Digital chairman and delegate mic systems for boardrooms & training halls.",
    brand: "Ahuja",
    category: "PA & Audio Solutions",
    icon: Music,
    image: "/ahuja conference.jpg"
  },
  {
    id: 25,
    name: "Ahuja SSA-250 Commercial Amplifier",
    description: "Heavy-duty amplifier for large public spaces and emergency audio.",
    brand: "Ahuja",
    category: "PA & Audio Solutions",
    icon: Music,
    image: "/ahuja amplifier .jpg"
  },
  // Lighting & Scene Management
  {
    id: 26,
    name: "KNX/DALI Gateway (ABB DGS/S 1.1)",
    description: "Interface for DALI-controlled lighting over KNX for commercial spaces.",
    brand: "ABB",
    category: "Lighting & Scene Management",
    icon: Lightbulb,
    image: "/dali gate.jpg"
  },
  {
    id: 27,
    name: "Zennio Z41 Pro Touch Panel",
    description: "Multi-function control panel for meeting rooms and commercial lobbies.",
    brand: "Zennio",
    category: "Lighting & Scene Management",
    icon: Network,
    image: "/zennio pro touch .jpg"
  },
  // Control & Integration Interfaces
  {
    id: 28,
    name: "NetxAutomation BMS Dashboard Builder",
    description: "Create custom floorplans and live monitoring of lights, HVAC, energy, etc.",
    brand: "NetxAutomation",
    category: "Control & Integration Interfaces",
    icon: Cpu,
    image: "/netx automation.png"
  },
  {
    id: 29,
    name: "ABB IP Router (KNXnet/IP Secure)",
    description: "Secure IP backbone for scalable building automation networks.",
    brand: "ABB",
    category: "Control & Integration Interfaces",
    icon: Network,
    image: "/abb ip router.jpg"
  }
]

function ProductCard({ product, index }: { product: Product; index: number }) {
  const IconComponent = product.icon
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: Math.min(index * 0.03, 0.3), duration: 0.3 }}
      className="h-full"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="group relative h-full flex flex-col bg-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Subtle blue gradient background */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_60%)] opacity-80 rounded-2xl" />
        
         {/* Card Content */}
         <div className="relative z-10 flex flex-col h-full p-6 lg:p-8">
           {/* Product Image or Icon Section */}
           <div className="mb-4">
             {product.image ? (
               <div className="relative w-full h-48 rounded-xl overflow-hidden bg-gray-100 mb-4">
                 <Image
                   src={product.image}
                   alt={product.name}
                   fill
                   className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                   loading={index < 3 ? "eager" : "lazy"}
                   quality={72}
                   placeholder="blur"
                   blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                 />
               </div>
             ) : (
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
             )}
           </div>

          {/* Brand Badge */}
          <div className="mb-3">
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              {product.brand}
            </span>
          </div>

          {/* Product Name */}
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-3 leading-tight">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm lg:text-base text-gray-600 leading-relaxed flex-grow">
            {product.description}
          </p>
        </div>

        {/* Enhanced gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/40 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-2xl z-0" />
      </div>
    </motion.div>
  )
}

function ProductSection({ 
  title, 
  subtitle, 
  products, 
  categoryIcon 
}: { 
  title: string
  subtitle: string
  products: Product[]
  categoryIcon: React.ElementType
}) {
  const IconComponent = categoryIcon
  const categoryGroups = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = []
    }
    acc[product.category].push(product)
    return acc
  }, {} as Record<string, Product[]>)

  return (
    <section className="pt-12 pb-6 px-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Product Categories */}
        {Object.entries(categoryGroups).map(([category, categoryProducts], categoryIndex) => (
          <div key={category} className="mb-12">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="text-2xl font-bold text-gray-900 mb-6"
            >
              {category}
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function ControlsProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative text-white pt-32 pb-52 px-4 overflow-hidden min-h-[90vh]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/control.png"
            alt="Controls Products Background"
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
                  Controls
                </h1>
                <h2 className="text-4xl lg:text-5xl font-bold text-amber-300">
                  Product Portfolio
                </h2>
              </motion.div>
              <motion.div
                variants={heroVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
                className="text-xl text-white max-w-3xl mx-auto"
              >
                <p className="mb-4">
                  Powered by Global Brands. Delivered with Local Expertise.
                </p>
                <p className="text-lg text-white/90">
                  Comprehensive automation solutions for residential and commercial applications
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Residential Products Section */}
      <ProductSection
        title="Residential Automation Products"
        subtitle="Smart home solutions designed for comfort, convenience, and energy efficiency"
        products={residentialProducts}
        categoryIcon={Building2}
      />

      {/* Commercial Products Section */}
      <ProductSection
        title="Commercial Automation Products"
        subtitle="Enterprise-grade building automation and management systems"
        products={commercialProducts}
        categoryIcon={Building2}
      />
    </div>
  )
}
