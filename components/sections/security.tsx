'use client'

import { AnimatedSection } from '@/components/ui/animated-components'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Lock, Globe, CheckCircle2 } from 'lucide-react'

const securityFeatures = [
  'End-to-end encryption',
  'Advanced threat detection',
  'Real-time monitoring',
  'Compliance certified',
  'Zero-trust architecture',
  'Incident response',
]

export default function Security() {
  return (
    <section id="security" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left side - Content */}
            <AnimatedSection>
              <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
                Security First
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                The Secure <span className="text-gradient">Networking & Cybersecurity</span> Process
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Trust Bytes allows your business and technology computers to store, transmit, 
                analyze, and manipulate big data in the digital world.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Boost Your Security Posture</h3>
                    <p className="text-muted-foreground">
                      Strengthen your defenses and ensure business continuity with cutting-edge cybersecurity solutions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <Lock className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">End-to-End Encryption</h3>
                    <p className="text-muted-foreground">
                      Protect your sensitive data and communications with military-grade encryption across all channels.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Secure Business Communications</h3>
                    <p className="text-muted-foreground">
                      Ensure safe and reliable interactions with clients, partners, and stakeholders through advanced threat detection.
                    </p>
                  </div>
                </div>
              </div>

              <Button variant="gradient" size="lg">
                Learn About Security
              </Button>
            </AnimatedSection>

            {/* Right side - Features Grid */}
            <AnimatedSection delay={0.2}>
              <Card className="p-8">
                <h3 className="text-2xl font-bold mb-6">Security Features</h3>
                <div className="grid grid-cols-2 gap-4">
                  {securityFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                  <div className="flex items-start gap-4">
                    <Shield className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-lg font-bold mb-2">Trusted by Businesses Worldwide</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        We help organizations build secure, high-performance networks that protect 
                        data and drive digital transformation.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
