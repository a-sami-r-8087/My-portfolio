'use client'
import '../styles/animations.css'

import React, { useState } from 'react'
import { 
  Terminal, 
  Shield, 
  Cpu, 
  Layers, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink,
  BookOpen,
  Code,
  CheckCircle2,
  Compass,
  ArrowRight,
  Send,
  User,
  Folder
} from 'lucide-react'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('sending')
    setTimeout(() => {
      setFormStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setFormStatus('idle'), 3000)
    }, 1200)
  }

  return (
    <div className="min-height-screen flex flex-col">
      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-[#1F2937] bg-[#0B0F19]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-wider text-[#E5E7EB]">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            a.sami.r
          </a>
          
          <nav className="hidden md:block">
            <ul className="flex gap-8 font-heading text-[13px] font-medium uppercase tracking-[0.15em] text-[#9CA3AF]">
              <li><a href="#about" className="transition-colors hover:text-[#E5E7EB]">About</a></li>
              <li><a href="#skills" className="transition-colors hover:text-[#E5E7EB]">Skills</a></li>
              <li><a href="#projects" className="transition-colors hover:text-[#E5E7EB]">Projects</a></li>
              <li><a href="#learning" className="transition-colors hover:text-[#E5E7EB]">Journey</a></li>
              <li><a href="#contact" className="transition-colors hover:text-[#E5E7EB]">Contact</a></li>
            </ul>
          </nav>

          <a 
            href="#contact" 
            className="rounded-full bg-blue-600/10 px-5 py-2 font-heading text-xs font-semibold tracking-wide text-blue-400 border border-blue-500/20 transition-all hover:bg-blue-600 hover:text-white hover:scale-105"
          >
            Get in Touch
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* ═══════════════════════════════════════════════════════════ */}
        <section id="hero" className="py-24 border-b border-[#1F2937] bg-gradient-to-b from-[#0B0F19] to-[#111827]/30 animate-fade-in">
        {/* ═══════════════════════════════════════════════════════════ */}
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-7 space-y-6">
                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 border border-blue-500/30 text-blue-400 font-mono text-[11px] tracking-wider uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-ping"></span>
                  Active Portfolio // Ready for Deployment
                </div>
                
                {/* Name — Outfit & DM Serif Display */}
                <h1 className="font-heading text-hero text-[#E5E7EB] font-bold leading-[1.05] tracking-tight">
                  Md As Sami<br />
                  <span className="font-display italic text-blue-400 font-normal">Rahman</span>
                </h1>
                
                {/* Role — Outfit */}
                <p className="font-heading text-sm md:text-base font-semibold tracking-[0.12em] uppercase text-blue-400">Web Developer • Cybersecurity Enthusiast</p>
                
                {/* Bio — Inter */}
                <p className="text-base md:text-lg text-[#9CA3AF] max-w-2xl leading-[1.8] font-light">
                  I build modern websites, explore cybersecurity concepts, and create practical digital solutions. Currently focused on strengthening my development skills through hands‑on projects and continuous learning.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a 
                    href="#projects" 
                    className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-heading text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-900/30 hover:scale-105"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  
                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 font-heading text-sm font-semibold text-[#E5E7EB] border border-[#1F2937] transition-all hover:bg-[#1f2937] hover:border-[#9CA3AF] hover:scale-105"
                  >
                    Contact Me
                  </a>

                  <div className="relative group cursor-not-allowed">
                    <div className="inline-flex items-center gap-2 rounded-full bg-transparent px-6 py-3 font-heading text-sm font-medium text-[#9CA3AF]/40 border border-[#1F2937]/30">
                      Resume (Coming Soon)
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Portrait */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative group">
                  {/* Subtle glow behind portrait */}
                  <div className="absolute inset-0 rounded-full bg-blue-600/10 blur-3xl scale-75 transition duration-1000 group-hover:bg-blue-600/20 group-hover:duration-200"></div>
                  <img 
                    src="/hero_portrait_transparent.png" 
                    alt="Md As Sami Rahman" 
                    className="relative w-full max-w-[380px] md:max-w-full object-contain transition-all duration-500 drop-shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                    style={{
                      maskImage: 'radial-gradient(ellipse 85% 90% at 50% 45%, black 60%, transparent 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 85% 90% at 50% 45%, black 60%, transparent 100%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        

        {/* ═══════════════════════════════════════════════════════════ */}
        {/*  ABOUT SECTION                                             */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <section id="about" className="py-24 border-b border-[#1F2937] bg-[#111827]/40 animate-fade-in">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl space-y-8">
              {/* Section label — JetBrains Mono */}
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-500">
                <User className="h-4 w-4" />
                01 // Identity
              </div>

              {/* Section heading */}
              <h2 className="font-heading text-section text-[#E5E7EB] font-bold tracking-tight">
                About <span className="font-display italic text-blue-400 font-normal">Me</span>
              </h2>

              {/* Body — Inter with generous line-height */}
              <div className="space-y-5 text-base md:text-[17px] text-[#9CA3AF] leading-[1.85] font-light">
                <p>
                  Hello, I’m <strong className="font-heading font-bold text-[#E5E7EB]">Md As Sami Rahman</strong>. I am an aspiring web developer and technology enthusiast with a strong interest in cybersecurity and software development.
                </p>
                <p>
                  My journey focuses on building practical digital solutions while continuously learning modern technologies and security concepts. I enjoy creating responsive websites, exploring how systems work, and leveraging modern tools to improve development workflows.
                </p>
                <p>
                  My goal is to combine creativity, technical knowledge, and problem-solving skills to build meaningful and reliable digital experiences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/*  SKILLS SECTION                                            */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <section id="skills" className="py-24 border-b border-[#1F2937] animate-fade-in">
          <div className="mx-auto max-w-7xl px-6">
            <div className="space-y-4 mb-14">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-500">
                <Cpu className="h-4 w-4" />
                02 // Toolkit
              </div>
              <h2 className="font-heading text-section text-[#E5E7EB] font-bold tracking-tight">
                Skills &amp; <span className="font-display italic text-blue-400 font-normal">Expertise</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Technical Skills */}
              <div className="rounded-xl border border-[#1F2937] bg-[#111827] p-8 space-y-6 hover:border-blue-600/30 transition-all duration-300">
                <h3 className="font-heading text-lg font-bold text-[#E5E7EB] border-b border-[#1F2937] pb-4 flex items-center gap-2 tracking-wide">
                  <Code className="h-4 w-4 text-blue-400" />
                  Technical Stack
                </h3>
                
                <ul className="grid grid-cols-2 gap-4 stagger-children">
                  {[
                    { name: 'HTML5', status: 'Core Competency' },
                    { name: 'CSS3', status: 'Core Competency' },
                    { name: 'JavaScript', status: 'Learning & Dev' },
                    { name: 'Responsive Design', status: 'Applied Practice' },
                    { name: 'Git & GitHub', status: 'Learning & Versioning' },
                    { name: 'Advanced Dev', status: 'Advanced Workflow' },
                    { name: 'Prompt Engineering', status: 'Systems Integration' },
                  ].map((skill, index) => (
                    <li key={index} className="flex flex-col p-4 rounded-lg bg-[#0B0F19] border border-[#1F2937]/50 hover:border-blue-500/30 transition-all duration-200 hover:translate-y-[-2px]">
                      <span className="font-heading text-sm font-bold text-[#E5E7EB] tracking-wide">{skill.name}</span>
                      <span className="font-mono text-[10px] text-blue-400/70 mt-1.5 tracking-wider uppercase">{skill.status}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Professional Skills */}
              <div className="rounded-xl border border-[#1F2937] bg-[#111827] p-8 space-y-6 hover:border-blue-600/30 transition-all duration-300">
                <h3 className="font-heading text-lg font-bold text-[#E5E7EB] border-b border-[#1F2937] pb-4 flex items-center gap-2 tracking-wide">
                  <Shield className="h-4 w-4 text-blue-400" />
                  Professional &amp; Methodological
                </h3>
                
                <ul className="grid grid-cols-2 gap-4 stagger-children">
                  {[
                      { name: 'Problem Solving', desc: 'Breaking down complex problems into manageable solutions' },
                      { name: 'Research', desc: 'Finding, evaluating, and understanding technical information' },
                      { name: 'Continuous Learning', desc: 'Actively learning new technologies and development practices' },
                      { name: 'Communication', desc: 'Presenting ideas clearly and documenting progress effectively' },
                  ].map((skill, index) => (
                    <li key={index} className="flex flex-col p-4 rounded-lg bg-[#0B0F19] border border-[#1F2937]/50 hover:border-blue-500/30 transition-all duration-200 hover:translate-y-[-2px]">
                      <span className="font-heading text-sm font-bold text-[#E5E7EB] tracking-wide">{skill.name}</span>
                      <span className="text-[12px] text-[#9CA3AF] mt-1.5 leading-relaxed font-light">{skill.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/*  PROJECTS SECTION                                          */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <section id="projects" className="py-24 border-b border-[#1F2937] animate-fade-in">
          <div className="mx-auto max-w-7xl px-6">
            <div className="space-y-4 mb-14">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-500">
                <Folder className="h-4 w-4" />
                03 // Projects
              </div>
              <h2 className="font-heading text-section text-[#E5E7EB] font-bold tracking-tight">
                Featured <span className="font-display italic text-blue-400 font-normal">Work</span>
              </h2>
              <p className="font-heading text-[11px] text-blue-400/80 font-semibold tracking-[0.15em] uppercase">
                Development repositories active. Inspect current live build stages below.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  id: '01',
                  title: 'Personal Portfolio Website',
                  desc: 'A premium developer portfolio, showcasing active learning logs, project structures, and core coding capability baselines.',
                  stack: ['React', 'Next.js', 'Tailwind CSS']
                },
                {
                  id: '02',
                  title: 'Business Landing Page',
                  desc: 'A modern, responsive storefront landing page targeting high conversion metrics and clean client component structures.',
                  stack: ['HTML5', 'CSS3', 'JavaScript']
                },
                {
                  id: '03',
                  title: 'Task Management App',
                  desc: 'An organized, utility-focused client app for handling prioritized goals, security checklists, and daily project sprints.',
                  stack: ['React', 'Tailwind CSS', 'LocalStorage']
                }
              ].map((project) => (
                <div key={project.id} className="group flex flex-col justify-between p-8 rounded-xl border border-[#1F2937] bg-[#111827] hover:border-blue-600/50 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 hover:translate-y-[-4px]">
                  <div className="space-y-5">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[11px] tracking-wider text-blue-500 uppercase">{project.id} // Active Build</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/10 px-2.5 py-1 font-mono text-[10px] font-medium text-yellow-400 border border-yellow-400/20 animate-pulse tracking-wider uppercase">
                        In Progress
                      </span>
                    </div>
                    
                    <h3 className="font-heading text-xl font-bold text-[#E5E7EB] group-hover:text-blue-400 transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    
                    <p className="text-sm text-[#9CA3AF] leading-[1.7] font-light">
                      {project.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#1F2937]/50 flex flex-wrap gap-2">
                    {project.stack.map((tech, idx) => (
                      <span key={idx} className="font-mono text-[10px] tracking-wider bg-[#0B0F19] px-3 py-1.5 rounded-full border border-[#1F2937] text-[#9CA3AF] uppercase">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/*  LEARNING JOURNEY SECTION                                  */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <section id="learning" className="py-24 border-b border-[#1F2937] animate-fade-in">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-6 space-y-8">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-500">
                  <BookOpen className="h-4 w-4" />
                  04 // Roadmap
                </div>
                
                <h2 className="font-heading text-section text-[#E5E7EB] font-bold tracking-tight">
                  Learning <span className="font-display italic text-blue-400 font-normal">Journey</span>
                </h2>
                
                <p className="text-base text-[#9CA3AF] leading-[1.85] font-light">
                  I believe continuous learning is one of the most important aspects of technology. Each project I build represents a step forward in my journey toward becoming a skilled developer and technology professional.
                </p>

                <div className="rounded-xl border border-blue-500/20 bg-blue-950/10 p-6 border-l-4 border-l-blue-600">
                  <p className="font-heading text-lg font-semibold italic text-blue-400/90 leading-relaxed">
                    &ldquo;Continuous optimization is the key to building secure and bulletproof digital ecosystems.&rdquo;
                  </p>
                </div>
              </div>

              <div className="md:col-span-6 space-y-4 stagger-children">
                {[
                  'Modern Web Development',
                  'JavaScript Fundamentals',
                  'Responsive UI Design',
                  'Cybersecurity Concepts',
                  'Advanced Development Workflows'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 rounded-xl bg-[#111827] border border-[#1F2937] hover:border-blue-500/20 transition-all duration-200 hover:translate-x-1">
                    <CheckCircle2 className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="font-heading text-sm font-bold text-[#E5E7EB] tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/*  CONTACT SECTION                                           */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <section id="contact" className="py-24 animate-fade-in">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-500">
                  <Mail className="h-4 w-4" />
                  05 // Communications
                </div>
                
                <h2 className="font-heading text-section text-[#E5E7EB] font-bold tracking-tight">
                  Get In <span className="font-display italic text-blue-400 font-normal">Touch</span>
                </h2>
                
                <p className="text-[#9CA3AF] max-w-md font-light leading-[1.7]">
                  Have a question, feedback, or a project concept? Send a secure handshake message below.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-3 text-sm text-[#9CA3AF] font-light">
                    <MapPin className="h-4 w-4 text-blue-500" />
                    <span>Ashulia, Savar, Dhaka, Bangladesh</span>
                  </div>

                  <a href="mailto:a.sami.r.8087@gmail.com" className="flex items-center gap-3 text-sm text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors font-light">
                    <Mail className="h-4 w-4 text-blue-500" />
                    <span className="font-mono text-[13px]">a.sami.r.8087@gmail.com</span>
                  </a>

                  <div className="flex items-center gap-3 text-sm text-[#9CA3AF] font-light">
                    <Phone className="h-4 w-4 text-blue-500" />
                    <span className="font-mono text-[13px]">+8801753190374</span>
                  </div>
                </div>

                {/* Social Connects */}
                <div className="flex gap-4 pt-4">
                  <a 
                    href="https://github.com/a-sami-r-8087" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3 rounded-full bg-[#111827] border border-[#1F2937] hover:border-blue-600 hover:text-blue-400 transition-all hover:scale-110"
                    aria-label="GitHub Profile"
                  >
                    <Github className="h-5 w-5" />
                  </a>

                  <a 
                    href="https://linkedin.com/in/a-sami-r-8087-placeholder" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3 rounded-full bg-[#111827] border border-[#1F2937] hover:border-blue-600 hover:text-blue-400 transition-all hover:scale-110"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="rounded-xl border border-[#1F2937] bg-[#111827] p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full rounded-lg bg-[#0B0F19] border border-[#1F2937] px-4 py-3 font-sans text-sm text-[#E5E7EB] focus:outline-none focus:border-blue-600 transition-all"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full rounded-lg bg-[#0B0F19] border border-[#1F2937] px-4 py-3 font-sans text-sm text-[#E5E7EB] focus:outline-none focus:border-blue-600 transition-all"
                      placeholder="name@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">Message</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full rounded-lg bg-[#0B0F19] border border-[#1F2937] px-4 py-3 font-sans text-sm text-[#E5E7EB] focus:outline-none focus:border-blue-600 transition-all resize-none"
                      placeholder="Type your message..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus !== 'idle'}
                    className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-blue-600 py-3 font-heading text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:scale-[1.02] disabled:opacity-50"
                  >
                    {formStatus === 'idle' && (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                    {formStatus === 'sending' && 'Transmitting...'}
                    {formStatus === 'success' && 'Message Received!'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1F2937] bg-[#0B0F19] py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-[11px] tracking-wider text-[#9CA3AF]">
            Md As Sami Rahman &bull; &copy; 2026
          </div>
          <div className="flex gap-6 font-heading text-[12px] tracking-wider uppercase text-[#9CA3AF]">
            <a href="#about" className="hover:text-[#E5E7EB] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#E5E7EB] transition-colors">Skills</a>
            <a href="#projects" className="hover:text-[#E5E7EB] transition-colors">Projects</a>
            <a href="#contact" className="hover:text-[#E5E7EB] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
