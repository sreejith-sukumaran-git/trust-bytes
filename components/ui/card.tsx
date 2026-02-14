'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        'glass rounded-2xl p-6 sm:p-8',
        hover && 'hover:shadow-2xl hover:shadow-primary/10',
        className
      )}
    >
      {children}
    </motion.div>
  )
}

interface GradientCardProps {
  children: ReactNode
  className?: string
}

export function GradientCard({ children, className }: GradientCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'relative overflow-hidden rounded-2xl p-6 sm:p-8',
        'bg-gradient-to-br from-primary/10 via-accent/5 to-transparent',
        'border border-white/10',
        'hover:shadow-2xl hover:shadow-primary/20',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300 hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
