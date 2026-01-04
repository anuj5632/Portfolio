'use client'

import { motion } from 'framer-motion'
import { AnimatedSection, FadeIn, SectionHeader } from '@/components/ui'
import { Trophy, Cloud, Star, Code2, Award, Zap } from 'lucide-react'

const achievements = [
  {
    id: 1,
    icon: Trophy,
    emoji: '🏆',
    title: 'Finalist – Mumbai Hacks 2025',
    description: 'Reached the final round of a national-level hackathon with a competitive tech solution. Competed against hundreds of teams, demonstrating innovation and technical excellence.',
    category: 'Hackathon',
    color: 'from-amber-500 to-orange-500',
    bgGlow: 'bg-amber-500/20',
    year: '2025',
  },
  {
    id: 2,
    icon: Cloud,
    emoji: '☁️',
    title: 'AWS Certified Cloud Practitioner',
    description: 'Demonstrated foundational cloud knowledge across compute, storage, security, and billing. Validated expertise in AWS cloud concepts and best practices.',
    category: 'Certification',
    color: 'from-orange-500 to-yellow-500',
    bgGlow: 'bg-orange-500/20',
    year: '2024',
  },
  {
    id: 3,
    icon: Star,
    emoji: '⭐',
    title: 'CodeChef 2★ Rated Programmer',
    description: 'Strong competitive programming skills with consistent problem-solving performance. Regularly participates in coding contests and maintains competitive ratings.',
    category: 'Competitive Programming',
    color: 'from-violet-500 to-purple-500',
    bgGlow: 'bg-violet-500/20',
    year: 'Ongoing',
  },
  {
    id: 4,
    icon: Code2,
    emoji: '🧩',
    title: 'LeetCode: 350+ Problems Solved',
    description: 'Hands-on experience with data structures, algorithms, and interview-style challenges. Consistent practice covering arrays, trees, graphs, dynamic programming, and more.',
    category: 'Problem Solving',
    color: 'from-cyan-500 to-blue-500',
    bgGlow: 'bg-cyan-500/20',
    year: 'Ongoing',
  },
]

export function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeader
            badge="Achievements"
            title="Milestones & Recognition"
            description="Proof of technical depth, consistency, and real-world exposure through competitions, certifications, and continuous learning"
          />
        </AnimatedSection>

        {/* Achievement Cards - Timeline Style */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-violet-500/50 hidden md:block" />

          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <FadeIn
                key={achievement.id}
                delay={index * 0.15}
                direction={index % 2 === 0 ? 'right' : 'left'}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${achievement.color} shadow-lg`} />
                    <div className={`absolute w-8 h-8 rounded-full ${achievement.bgGlow} animate-pulse`} />
                  </div>

                  {/* Card */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
                      {/* Gradient overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                      
                      {/* Glow effect */}
                      <div className={`absolute -top-20 -right-20 w-40 h-40 ${achievement.bgGlow} rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />

                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <span className="text-2xl">{achievement.emoji}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-xs font-medium text-foreground/60">
                                {achievement.category}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {achievement.year}
                              </span>
                            </div>
                            <h3 className="text-lg md:text-xl font-semibold group-hover:text-primary transition-colors">
                              {achievement.title}
                            </h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Empty space for timeline alignment */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Stats summary */}
        <FadeIn delay={0.5}>
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-violet-500/10 border border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Trophy, value: 'Finalist', label: 'National Hackathon' },
                { icon: Award, value: 'AWS', label: 'Cloud Certified' },
                { icon: Star, value: '2★', label: 'CodeChef Rating' },
                { icon: Zap, value: '350+', label: 'Problems Solved' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-xl bg-white/5">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
