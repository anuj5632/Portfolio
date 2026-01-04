'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Linkedin, Mail, Twitter, Heart, ArrowUp } from 'lucide-react'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/anuj5632', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/anuj-chandrakar-a070182a1', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com/anujchandrakar', icon: Twitter },
  { name: 'Email', href: 'mailto:anuj.chandrakar99@gmail.com', icon: Mail },
]

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5">
      {/* Gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      
      <div className="container-custom py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-tight">
                <span className="gradient-text">Anuj</span>
                <span className="text-foreground/80">.dev</span>
              </span>
            </Link>
            <p className="text-muted-foreground max-w-xs">
              Machine Learning Engineer & Full-Stack Developer building intelligent solutions that make an impact.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/60">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/60">
              Connect
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-foreground/60 hover:text-foreground hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  <link.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Open to opportunities in AI/ML and Full-Stack Development.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {new Date().getFullYear()} Anuj Chandrakar. Built with
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            using Next.js
          </p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-xl bg-white/5 border border-white/10 text-foreground/60 hover:text-foreground hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
