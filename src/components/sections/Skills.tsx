'use client'

import { motion } from 'framer-motion'
import { AnimatedSection, FadeIn, SectionHeader } from '@/components/ui'
import { 
  Brain, 
  Code2, 
  Database, 
  Cloud, 
  Globe, 
  Layers,
  Cpu,
  GitBranch
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Machine Learning & AI',
    icon: Brain,
    color: 'from-violet-500 to-purple-600',
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'Deep Learning', level: 85 },
      { name: 'CNNs', level: 85 },
      { name: 'Scikit-learn', level: 88 },
      { name: 'TensorFlow/Keras', level: 80 },
      { name: 'MLflow', level: 75 },
    ],
  },
  {
    title: 'Backend Development',
    icon: Layers,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'Java', level: 85 },
      { name: 'Flask', level: 88 },
      { name: 'FastAPI', level: 85 },
      { name: 'Spring Boot', level: 82 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    title: 'Frontend Development',
    icon: Globe,
    color: 'from-cyan-500 to-teal-500',
    skills: [
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 85 },
      { name: 'TypeScript', level: 82 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML/CSS', level: 92 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Cloud,
    color: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'AWS', level: 75 },
      { name: 'Git/GitHub', level: 90 },
      { name: 'SQL', level: 85 },
      { name: 'Docker', level: 72 },
      { name: 'Linux', level: 78 },
      { name: 'VS Code', level: 95 },
    ],
  },
]

const techStack = [
  'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL',
  'React', 'Next.js', 'Tailwind CSS', 'Node.js',
  'Flask', 'FastAPI', 'Spring Boot', 'REST APIs',
  'TensorFlow', 'Scikit-learn', 'MLflow', 'Pandas',
  'AWS', 'Docker', 'Git', 'PostgreSQL', 'MongoDB'
]

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeader
            badge="Technical Skills"
            title="My Tech Arsenal"
            description="A comprehensive toolkit spanning AI/ML, backend systems, and modern frontend technologies"
          />
        </AnimatedSection>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <FadeIn key={category.title} delay={categoryIndex * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/80">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 1, 
                            delay: (categoryIndex * 0.1) + (skillIndex * 0.05),
                            ease: [0.21, 0.47, 0.32, 0.98] 
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Tech Stack Cloud */}
        <FadeIn delay={0.4}>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-6">Technologies I Work With</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-foreground/80 hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
