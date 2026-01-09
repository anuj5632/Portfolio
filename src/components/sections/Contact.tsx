'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatedSection, FadeIn, SectionHeader, Button, Input, Textarea } from '@/components/ui'
import { 
  Send, 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'anuj.chandrakar99@gmail.com',
    href: 'mailto:anuj.chandrakar99@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'India',
    href: null,
  },
]

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/anuj5632', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/anuj-chandrakar-a070182a1', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com/anujchandrakar', icon: Twitter },
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1500))
      
      // In production, you would send the data to your backend here
      console.log('Form submitted:', data)
      
      setSubmitStatus('success')
      reset()
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-violet-500/5 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeader
            badge="Get in Touch"
            title="Let's Work Together"
            description="Have a project in mind or just want to chat? I'm always open to discussing new opportunities and ideas."
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <FadeIn delay={0.1} className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Let&apos;s connect</h3>
                <p className="text-muted-foreground">
                  I&apos;m currently open to AI/ML internships, full-time roles, and exciting startup 
                  opportunities. Whether you have a question or just want to say hi, I&apos;ll try my 
                  best to get back to you!
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div>
                <p className="text-sm text-muted-foreground mb-4">Follow me on</p>
                <div className="flex gap-3">
                  {socialLinks.map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 hover:border-white/20 transition-all"
                    >
                      <link.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Availability badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-sm text-green-400">Available for opportunities</span>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.2} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/10"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <Input
                  {...register('name')}
                  id="name"
                  label="Your Name"
                  placeholder="John Doe"
                  error={errors.name?.message}
                />
                <Input
                  {...register('email')}
                  id="email"
                  type="email"
                  label="Email Address"
                  placeholder="john@example.com"
                  error={errors.email?.message}
                />
              </div>

              <div className="mb-6">
                <Input
                  {...register('subject')}
                  id="subject"
                  label="Subject"
                  placeholder="What's this about?"
                  error={errors.subject?.message}
                />
              </div>

              <div className="mb-6">
                <Textarea
                  {...register('message')}
                  id="message"
                  label="Message"
                  placeholder="Tell me about your project, question, or just say hello..."
                  rows={5}
                  error={errors.message?.message}
                />
              </div>

              {/* Submit button & status */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  isLoading={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </Button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-green-400"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">Message sent successfully!</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-red-400"
                  >
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">Something went wrong. Please try again.</span>
                  </motion.div>
                )}
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
