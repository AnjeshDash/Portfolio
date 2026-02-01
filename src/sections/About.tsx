import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TechSphere } from '@/components/three';
import { Code2, Database, Lock, Server, Cloud, Layers } from 'lucide-react';
import gsap from 'gsap';

const skills = [
  { name: 'Java', icon: Code2, level: 95, color: '#3b82f6' },
  { name: 'Spring Boot', icon: Server, level: 90, color: '#10b981' },
  { name: 'REST APIs', icon: Layers, level: 88, color: '#8b5cf6' },
  { name: 'PostgreSQL', icon: Database, level: 85, color: '#06b6d4' },
  { name: 'Security (OAuth2/JWT)', icon: Lock, level: 82, color: '#f59e0b' },
  { name: 'Docker', icon: Cloud, level: 80, color: '#ec4899' },
];

const technologies = [
  'Java', 'Python', 'Spring Boot', 'Spring Security', 'Apache Kafka', 
  'PostgreSQL', 'H2', 'SQLite', 'Elasticsearch', 'SQL',
  'Keycloak', 'OAuth2', 'JWT', 'RBAC', 'Docker',
  'Git', 'Maven', 'Gradle', 'Jackson', 'REST API Design', 'Distributed Systems'
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const skillBarsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (isInView) {
      skillBarsRef.current.forEach((bar, index) => {
        if (bar) {
          gsap.fromTo(
            bar,
            { width: '0%' },
            { 
              width: `${skills[index].level}%`, 
              duration: 1.5, 
              ease: 'power3.out',
              delay: 0.5 + index * 0.1 
            }
          );
        }
      });
    }
  }, [isInView]);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background 3D element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[600px] opacity-50 pointer-events-none hidden lg:block">
        <TechSphere className="w-full h-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-blue-400 font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Passionate About <span className="text-gradient">Backend Engineering</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building robust, scalable, and secure systems that power modern applications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-strong rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Who I Am
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a backend developer specializing in Java and Spring Boot, with hands-on experience 
                constructing secure, production-style REST APIs using OAuth2, JWT, Kafka, and Elasticsearch. 
                I focus on shaping scalable backend systems aligned with real-world engineering workflows.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My expertise includes designing and implementing secure authentication and authorization 
                mechanisms, working with event-driven architectures using Apache Kafka, and building 
                efficient database solutions with PostgreSQL and Elasticsearch.
              </p>
            </div>

            {/* Tech Stack Tags */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Technical Skills</h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.03 }}
                    className="px-3 py-1.5 rounded-lg glass text-sm text-muted-foreground hover:text-white hover:bg-white/10 transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right side - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">
              Core Competencies
            </h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${skill.color}20` }}
                      >
                        <skill.icon 
                          className="w-5 h-5" 
                          style={{ color: skill.color }}
                        />
                      </div>
                      <span className="text-white font-medium">{skill.name}</span>
                    </div>
                    <span className="text-muted-foreground text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      ref={(el) => {
                        if (el) skillBarsRef.current[index] = el;
                      }}
                      className="h-full rounded-full transition-all duration-300"
                      style={{ 
                        backgroundColor: skill.color,
                        width: '0%'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              {[
                { value: '100+', label: 'LeetCode Problems' },
                { value: '3+', label: 'Production Systems' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
