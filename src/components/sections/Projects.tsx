'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimatedSection, FadeIn, SectionHeader } from '@/components/ui'
import { 
  ExternalLink, 
  Github, 
  Play,
  Video,
  Link as LinkIcon,
  Activity,
  Layers,
  Sparkles
} from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Text-to-Video Generation Platform',
    description: 'A cutting-edge AI platform that converts text prompts into short, AI-generated videos. Built with a focus on Generative AI and media automation, this project showcases advanced deep learning techniques and scalable backend architecture.',
    longDescription: 'This platform leverages state-of-the-art generative models to transform textual descriptions into dynamic video content. The system handles prompt processing, model inference, and video rendering through an optimized pipeline.',
    image: '/projects/text-to-video.jpg',
    tags: ['Python', 'Flask', 'FastAPI', 'Generative AI', 'Deep Learning', 'FFmpeg'],
    category: 'AI/ML',
    icon: Video,
    color: 'from-violet-500 to-purple-600',
    github: 'https://github.com/anuj5632/text-to-video',
    live: null,
    featured: true,
    highlights: [
      'Generative AI for video synthesis',
      'Scalable Flask/FastAPI backend',
      'Optimized inference pipeline',
      'Media automation workflow'
    ]
  },
  {
    id: 2,
    title: 'Bitly Clone - URL Shortener',
    description: 'A full-featured URL shortening service built with Spring Boot. Features secure JWT authentication, RESTful APIs, and a scalable backend architecture designed for high performance.',
    longDescription: 'This enterprise-grade URL shortener demonstrates advanced backend development skills with Spring Boot, implementing secure authentication, rate limiting, and analytics tracking.',
    image: '/projects/url-shortener.jpg',
    tags: ['Java', 'Spring Boot', 'JWT', 'REST APIs', 'PostgreSQL', 'Redis'],
    category: 'Backend',
    icon: LinkIcon,
    color: 'from-blue-500 to-cyan-500',
    github: 'https://github.com/anuj5632/url-shortener',
    live: null,
    featured: true,
    highlights: [
      'JWT-based authentication',
      'RESTful API design',
      'Scalable architecture',
      'Analytics & tracking'
    ]
  },
  {
    id: 3,
    title: 'MedIntel',
    description: 'MedIntel is an AI-driven hospital intelligence platform that uses a multi-agent architecture to predict patient inflow, optimize staff scheduling, manage medical supplies, detect potential outbreaks early, and provide real-time decision dashboards using data-driven insights..',
    longDescription: 'This project leverages machine learning for healthcare intelligence by developing a robust predictive model with advanced feature engineering, cross-validation, and optimized performance for real-world decision support.',
    image: '/projects/cancer-prediction.jpg',
    tags: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 
 'FastAPI', 'AI Agents', 'Predictive Analytics', 
 'Healthcare AI', 'ML Pipeline']
,
    category: 'AI/ML',
    icon: Activity,
    color: 'from-emerald-500 to-teal-500',
    github: 'https://github.com/Ani-ket-c/MedIntelHackathon',
    live: null,
    featured: true,
    highlights: [
  'End-to-end ML lifecycle',
  'Advanced feature engineering',
  'Robust model evaluation & validation',
  'AI-driven healthcare decision support'
]

  },
]

const categories = ['All', 'AI/ML', 'Backend', 'Full-Stack']

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            badge="Featured Work"
            title="Projects I've Built"
            description="A showcase of my work in AI/ML, backend development, and full-stack applications"
          />
        </AnimatedSection>

        {/* Category Filter */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
                    : 'bg-white/5 border border-white/10 text-foreground/70 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </FadeIn>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group relative"
              >
                <div className="relative h-full p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  {/* Project Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <project.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Category Badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-foreground/60">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-medium text-primary flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {project.highlights.slice(0, 3).map((highlight, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/5 text-xs font-medium text-foreground/60"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2.5 py-1 rounded-lg bg-white/5 text-xs font-medium text-foreground/60">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </motion.a>
                    )}
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-sm font-medium text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View More */}
        <FadeIn delay={0.3}>
          <div className="text-center mt-12">
            <motion.a
              href="https://github.com/anuj5632"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-foreground/80 font-medium transition-all"
            >
              <Github className="w-5 h-5" />
              View All Projects on GitHub
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
