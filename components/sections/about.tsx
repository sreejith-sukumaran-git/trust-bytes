'use client'

import { AnimatedSection, SlideIn } from '@/components/ui/animated-components'
import { GradientCard } from '@/components/ui/card'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              About Trust Bytes
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Driving Digital <span className="text-gradient">Transformation</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Leading provider of innovative IT solutions in the region
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
            <SlideIn direction="left">
              <GradientCard className="h-full">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-primary">●</span> Our Vision
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  At Trust Bytes, our vision is to be the leading provider of innovative and 
                  transformative IT solutions in the region, enabling businesses to thrive in a 
                  digital-first world. We aspire to empower organizations across industries with 
                  the latest technologies, driving efficiency, security, and sustainable growth.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  By fostering strong partnerships and continuous innovation, we aim to be at 
                  the forefront of digital transformation, setting new standards in service 
                  excellence and technological advancement.
                </p>
              </GradientCard>
            </SlideIn>

            <SlideIn direction="right">
              <GradientCard className="h-full">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-accent">●</span> Our Mission
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Our mission is to become a leading regional IT solutions provider — delivering 
                  cutting-edge technology and digital services that empower various sectors and 
                  accelerate the region&apos;s digital transformation.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  We aim to bring the latest innovations to the market, helping businesses unlock 
                  new opportunities, streamline operations, and drive sustainable growth. We are 
                  committed to excellence, security, and building lasting partnerships with our clients.
                </p>
              </GradientCard>
            </SlideIn>
          </div>

          {/* Stats */}
          <SlideIn direction="up">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '500+', label: 'Projects Delivered' },
                { value: '98%', label: 'Client Satisfaction' },
                { value: '24/7', label: 'Support Available' },
                { value: '15+', label: 'Years Experience' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="glass rounded-xl p-6 text-center hover:bg-white/10 transition-colors"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </SlideIn>
        </AnimatedSection>
      </div>
    </section>
  )
}
