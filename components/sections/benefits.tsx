'use client'

import { AnimatedSection, StaggerContainer } from '@/components/ui/animated-components'
import { GradientCard } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { staggerItem } from '@/components/ui/animated-components'
import {
  Rocket,
  TrendingUp,
  Target,
  Zap,
  ShieldCheck,
  Users,
} from 'lucide-react'

const benefits = [
  {
    icon: Rocket,
    title: 'Seamless Integration',
    description: 'Effortlessly integrate our solutions with your existing infrastructure for smooth digital transformation.',
  },
  {
    icon: TrendingUp,
    title: 'Grow Your Brand',
    description: 'Leverage cutting-edge technology to expand your market reach and accelerate business growth.',
  },
  {
    icon: Target,
    title: 'Increase Conversion Rate',
    description: 'Optimize your digital presence with data-driven solutions that drive measurable results.',
  },
  {
    icon: Zap,
    title: 'Business Solutions',
    description: 'Comprehensive business tools that streamline operations and enhance productivity.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk Management',
    description: 'Advanced security protocols and monitoring to protect your business from cyber threats.',
  },
  {
    icon: Users,
    title: 'Business Administration',
    description: 'Powerful administrative tools to manage and optimize your entire organization.',
  },
]

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 sm:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Key Benefits
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Why Choose <span className="text-gradient">Trust Bytes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Smart solutions that empower your business to store, transmit, analyze, 
            and manipulate big data in the digital world
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div key={index} variants={staggerItem}>
              <GradientCard className="h-full">
                <div className="mb-6">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </GradientCard>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* CTA Section */}
        <AnimatedSection delay={0.3} className="mt-20 text-center">
          <div className="glass rounded-3xl p-8 sm:p-12 max-w-4xl mx-auto border-2 border-primary/20">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-xl text-muted-foreground mb-8">
              Join businesses worldwide in securing and optimizing their IT infrastructure
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
              >
                Get Started Today
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center h-12 px-8 rounded-lg border-2 border-primary/50 bg-transparent hover:bg-primary/10 hover:border-primary font-medium transition-colors"
              >
                Explore Solutions
              </motion.a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
