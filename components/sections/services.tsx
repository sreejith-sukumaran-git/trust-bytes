'use client'

import { AnimatedSection, StaggerContainer } from '@/components/ui/animated-components'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { staggerItem } from '@/components/ui/animated-components'
import {
  Shield,
  Mail,
  Server,
  Lock,
  Database,
  Cog,
  Network,
  FileText,
} from 'lucide-react'

const services = [
  {
    icon: Shield,
    title: 'Aramco CCC and CCC+',
    description: 'Comprehensive cybersecurity compliance and certification services for enterprise-grade security standards.',
  },
  {
    icon: Mail,
    title: 'Email Solutions',
    description: 'Microsoft, G-Suite, Zoho and other enterprise email services with advanced security and collaboration features.',
  },
  {
    icon: Network,
    title: 'Firewall Solutions',
    description: 'Sophos, Fortigate, Sonicwall, Palo Alto firewall installation and configuration for robust network protection.',
  },
  {
    icon: Database,
    title: 'ERP Solutions',
    description: 'Odoo, Tally, POS solutions software, HR Management, and Accounting Solutions for streamlined business operations.',
  },
  {
    icon: Lock,
    title: 'Security Solutions',
    description: 'Antivirus, Email Security Solutions, and comprehensive Network Security to protect your digital assets.',
  },
  {
    icon: Cog,
    title: 'IT Maintenance',
    description: 'Yearly Maintenance Contract of all your IT infrastructure ensuring optimal performance and reliability.',
  },
  {
    icon: Server,
    title: 'Cloud Services',
    description: 'Domain hosting, website development, and cloud infrastructure management for modern businesses.',
  },
  {
    icon: FileText,
    title: 'Business Administration',
    description: 'Comprehensive business administration tools and solutions to streamline your operations.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Comprehensive <span className="text-gradient">IT Solutions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enterprise-grade technology services designed to secure, optimize, and transform your business
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div key={index} variants={staggerItem}>
              <Card className="h-full group">
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
