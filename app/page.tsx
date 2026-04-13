'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Home() {
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  const handleButtonClick = (id: string) => {
    setClickedButton(id);
    setTimeout(() => setClickedButton(null), 600);
  };
  const projects = [
    {
      title: 'Press Me Pretty',
      category: 'Business & Web',
      description: 'Website and app concepts for a nail tech booking platform with clean branding',
      image: '💅',
      tags: ['Web Design', 'Branding', 'UI/UX'],
    },
    {
      title: 'Personal Portfolio',
      category: 'Web Design',
      description: 'Responsive portfolio showcasing creative work with minimal, clean aesthetics',
      image: '🌐',
      tags: ['Portfolio', 'Responsive', 'Design'],
    },
    {
      title: 'Brand Identity Projects',
      category: 'Branding',
      description: 'Logo design and animated intros for news outlets and small businesses',
      image: '✨',
      tags: ['Logo Design', 'Animation', 'Branding'],
    },
    {
      title: 'Video & Content Creation',
      category: 'Media',
      description: 'Promotional videos, intros, and digital content for various platforms',
      image: '🎬',
      tags: ['Video', 'CapCut', 'Content'],
    },
  ];

  const skills = [
    {
      category: 'Design & Creative',
      items: ['Logo Design', 'Brand Identity', 'Web Design', 'UI/UX', 'Video Editing', 'Animation'],
    },
    {
      category: 'Tools & Software',
      items: ['Canva', 'Adobe Express', 'CapCut', 'FlutterFlow', 'Figma', 'Adobe Suite'],
    },
    {
      category: 'Business & Marketing',
      items: ['Digital Marketing', 'Content Writing', 'Copy Writing', 'Client Handling', 'Social Media'],
    },
    {
      category: 'Core Competencies',
      items: ['Problem Solving', 'Teamwork', 'Communication', 'Quick Learning', 'Project Management'],
    },
  ];

  const experience = [
    {
      role: 'Front Desk Officer',
      company: 'Da Yatra Hotel, Courtyard & Resort',
      location: 'Pokhara, Nepal',
      period: 'Recent',
      description: 'Guest relations, reservations, and front office coordination with focus on customer satisfaction',
    },
    {
      role: 'Creative & Freelance Projects',
      company: 'Various Clients',
      location: 'Remote',
      period: 'Ongoing',
      description: 'Logo design, animated intros, portfolio building, and brand identity development',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
          <Link href="#" className="text-2xl font-bold tracking-tight">
            <span className="text-accent">Sanjog</span> AC
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition">
              About
            </Link>
            <Link href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition">
              Projects
            </Link>
            <Link href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition">
              Skills
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/10">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes shine {
            0% { box-shadow: 0 0 20px rgba(249, 115, 22, 0.3); }
            50% { box-shadow: 0 0 40px rgba(249, 115, 22, 0.6); }
            100% { box-shadow: 0 0 20px rgba(249, 115, 22, 0.3); }
          }
          @keyframes pulse-scale {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          .float-image {
            animation: float 3s ease-in-out infinite;
          }
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
          }
          .hero-image {
            animation: shine 3s ease-in-out infinite;
          }
          .button-press {
            animation: pulse-scale 0.6s ease-out;
          }
        `}
        </style>

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="fade-in-up">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                Hi, I'm <span className="text-accent">Sanjog</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                A creative, tech-curious professional turning ideas into <span className="text-foreground font-semibold">clean visuals, functional products, and meaningful experiences</span>.
              </p>
              <p className="text-lg text-muted-foreground mb-12">
                Specializing in media branding, digital design, app prototyping, and business solutions.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <button
                  onClick={() => handleButtonClick('cta1')}
                  className={`px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold inline-flex items-center gap-2 transition-all duration-300 ${
                    clickedButton === 'cta1' ? 'button-press' : ''
                  }`}
                >
                  Let's Work Together
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleButtonClick('cta2')}
                  className={`px-8 py-3 border border-border hover:bg-secondary/50 text-foreground rounded-lg font-semibold transition-all duration-300 ${
                    clickedButton === 'cta2' ? 'button-press' : ''
                  }`}
                >
                  View My Work
                </button>
              </div>
            </div>

            {/* Image Content */}
            <div className="flex justify-center items-center">
              <div className="float-image hero-image rounded-2xl overflow-hidden border-2 border-accent/30 shadow-2xl">
                <img
                  src="/images/sanjog-profile.jpg"
                  alt="Sanjog AC - Professional portrait in traditional Nepali attire at Ghandruk, Kashmir"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-card border-y border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a motivated learner with hands-on experience across media branding, digital content, hospitality, and business support. I adapt quickly, work well under pressure, and focus on delivering practical, high-quality outcomes.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I've worked on real-world projects from logo design and animated intros to website creation and app prototyping. I enjoy the intersection of creativity and technology, where design meets functionality.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently pursuing Digital Marketing studies while actively taking on creative projects. I'm always open to new opportunities, collaborations, and learning experiences.
              </p>
            </div>
            <div className="bg-secondary/30 rounded-lg p-8 border border-border">
              <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-accent font-semibold text-sm uppercase tracking-wide">Location</p>
                  <p className="text-foreground text-lg">Nepal</p>
                </div>
                <div>
                  <p className="text-accent font-semibold text-sm uppercase tracking-wide">Focus Areas</p>
                  <p className="text-foreground text-lg">Media, Design, Tech, Marketing</p>
                </div>
                <div>
                  <p className="text-accent font-semibold text-sm uppercase tracking-wide">Current Role</p>
                  <p className="text-foreground text-lg">Creative Professional & Student</p>
                </div>
                <div>
                  <p className="text-accent font-semibold text-sm uppercase tracking-wide">Interests</p>
                  <p className="text-foreground text-lg">App Building, Branding, Video, Gaming</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <div
                key={i}
                className="group rounded-lg border border-border bg-card hover:bg-secondary/50 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-secondary via-card to-secondary/50 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                <div className="p-8">
                  <p className="text-sm text-accent font-semibold uppercase tracking-wide mb-2">{project.category}</p>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="inline-flex items-center text-accent hover:text-primary transition font-semibold">
                    Learn More
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 md:py-32 bg-secondary/5 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <div key={i} className="border-l-2 border-accent pl-8 pb-8 last:pb-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-2xl font-bold">{exp.role}</h3>
                  <span className="text-accent font-semibold text-sm">{exp.period}</span>
                </div>
                <p className="text-lg text-muted-foreground mb-1">{exp.company}</p>
                <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>
                <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, i) => (
              <div key={i} className="rounded-lg border border-border bg-card p-8">
                <h3 className="text-xl font-bold mb-6 text-accent">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-secondary text-foreground text-sm rounded-full font-medium hover:bg-accent/20 hover:text-accent transition cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-secondary/5 to-primary/5 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            I'm always open to new opportunities, creative projects, and collaborations. Feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              <Mail className="mr-2 w-5 h-5" />
              Get In Touch
            </Button>
            <Button size="lg" variant="outline">
              Download CV
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 pt-12 border-t border-border">
            <a
              href="#"
              className="p-3 rounded-lg bg-secondary hover:bg-accent/20 text-foreground hover:text-accent transition"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg bg-secondary hover:bg-accent/20 text-foreground hover:text-accent transition"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg bg-secondary hover:bg-accent/20 text-foreground hover:text-accent transition"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center text-muted-foreground text-sm">
          <p>© 2024 Sanjog AC. All rights reserved. | Crafted with creativity and code.</p>
        </div>
      </footer>
    </div>
  );
}
