'use client'

import { motion } from 'framer-motion'
import { AnimatedSection, FadeIn } from '@/components/ui'
import { Code2, Brain, Rocket, Coffee } from 'lucide-react'

const highlights = [
  {
    icon: Brain,
    title: 'ML & AI Focus',
    description: 'Deep expertise in Machine Learning, CNNs, and Generative AI',
  },
  {
    icon: Code2,
    title: 'Full-Stack Skills',
    description: 'End-to-end development from React frontends to scalable backends',
  },
  {
    icon: Rocket,
    title: 'Product Mindset',
    description: 'Building solutions that solve real problems for real users',
  },
  {
    icon: Coffee,
    title: 'Continuous Learner',
    description: '350+ LeetCode problems solved, AWS certified, and always growing',
  },
]

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container-custom">
        <AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text content */}
            <div className="space-y-6">
              <FadeIn>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                  About Me
                </span>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                  Bridging the gap between{' '}
                  <span className="gradient-text">intelligent systems</span> and{' '}
                  <span className="gradient-text">beautiful products</span>
                </h2>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    I&apos;m a Machine Learning Engineer and Full-Stack Developer passionate about 
                    building AI-powered applications that create real impact. My journey spans 
                    from training deep learning models to crafting intuitive user interfaces.
                  </p>
                  <p>
                    With hands-on experience in CNNs, Generative AI, and modern web technologies 
                    like Next.js and Spring Boot, I bring a unique perspective to every project—combining 
                    technical depth with product thinking.
                  </p>
                  <p>
                    Currently focused on exploring opportunities in AI/ML roles, product-driven startups, 
                    and research initiatives including GSoC. I thrive in environments where innovation 
                    meets execution.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="flex flex-wrap gap-4 pt-4">
                  <a href="#contact" className="btn-primary">
                    Get in Touch
                  </a>
                  <a href="#projects" className="btn-secondary">
                    View My Work
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Right: Highlight cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <FadeIn key={item.title} delay={0.1 * (index + 1)} direction="left">
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
