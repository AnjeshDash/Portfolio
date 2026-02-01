import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown } from 'lucide-react';
import { ParticleField } from '@/components/three';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <ParticleField className="z-0" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-12">
          {/* Left side - Text content */}
          <div className="flex-1 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 rounded-full glass text-sm text-blue-400 font-medium">
                Backend Developer | Java Developer | Full Stack Developer
              </span>
            </motion.div>

            <h1 
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 opacity-0"
            >
              <span className="text-white">Hi, I'm </span>
              <span className="text-gradient">Anjesh Ranjan Dash</span>
              <br />
            </h1>

            <p 
              ref={subtitleRef}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 opacity-0"
            >
              Backend developer specializing in Java and Spring Boot, with hands-on experience 
              constructing secure, production-style REST APIs using OAuth2, JWT, Kafka, and Elasticsearch. 
              Focused on shaping scalable backend systems aligned with real-world engineering workflows.
            </p>

            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center justify-center gap-4 mb-8 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                Hyderabad, India
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-400" />
                +91-8106464893
              </span>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap items-center justify-center gap-4 mb-8"
            >
              <a 
                href="https://github.com/AnjeshDash" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover:bg-white/10 transition-all duration-300 hover:scale-110 group"
              >
                <Github className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://www.linkedin.com/in/anjesh-ranjan-dash-bb9a98251/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover:bg-white/10 transition-all duration-300 hover:scale-110 group"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-blue-400 transition-colors" />
              </a>
              <a 
                href="mailto:anjeshdash@gmail.com"
                className="p-3 rounded-xl glass hover:bg-white/10 transition-all duration-300 hover:scale-110 group"
              >
                <Mail className="w-5 h-5 text-muted-foreground group-hover:text-red-400 transition-colors" />
              </a>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <a 
                href="#projects"
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
              >
                View Projects
              </a>
              <a 
                href="#resume"
                className="px-8 py-3 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                View Resume
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 p-2 rounded-full glass hover:bg-white/10 transition-all duration-300"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </motion.button>
    </section>
  );
}
