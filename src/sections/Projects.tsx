import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Github, ChevronLeft, ChevronRight, Calendar, Search, FileText } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Event Ticketing Platform',
    description: '• Project Overview: A comprehensive, step-by-step guide to building a full-featured Event Ticket Platform using Spring Boot, React, Keycloak, and PostgreSQL, designed for organizing, selling, and validating event tickets.\n• System Architecture: Features a Spring Boot backend with Spring Security, PostgreSQL database, Keycloak for authentication/authorization, React frontend, and Docker for containerized services.\n• Core User Flows & Features: Supports event organizers (create/manage events), attendees (browse/purchase tickets), and staff (validate tickets via QR scanning), with ticket lifecycle management, sales reporting, and real-time validation.\n• Technical Implementation: Includes domain modeling with JPA entities, REST API design, role-based access control (JWT), QR code generation (ZXing), pagination, exception handling, and automated user provisioning.\n• Development Journey: Structured into modules covering system design, UI/UX, domain modeling, project setup, feature implementation (event CRUD, ticket purchase, validation), security configuration, and end-to-end testing.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Keycloak'],
    github: 'https://github.com/AnjeshDash/Event-Ticket-Platform',
    icon: Calendar,
    color: '#3b82f6'
  },
  {
    id: 2,
    title: 'Restaurant Review Platform',
    description: '• Project Overview: A detailed guide to building an intermediate-level Restaurant Review Platform using Spring Boot, Elasticsearch, Keycloak, and Next.js, with a focus on search, authentication, and image handling.\n• Architecture & Tech Stack: The system is composed of a Spring Boot backend with Spring Security, Elasticsearch for advanced search and geospatial queries, Keycloak for authentication, and a Next.js frontend.\n• Core Features: Includes restaurant creation, review management with 48-hour edit windows, photo uploads, geolocation-based search, fuzzy text search, sorting, filtering, and pagination.\n• Development Setup: Step-by-step instructions for setting up the environment using Docker Compose (for Elasticsearch, Kibana, and Keycloak), Maven, Java 21, Node 20+, and IntelliJ IDEA.\n• Module Structure: Organized into modules covering domain modeling, security, photo upload, restaurant CRUD operations, review management (create, list, retrieve, update, delete), and REST API design with DTOs and mappers.',
    tech: ['Java', 'Spring Boot', 'Elasticsearch', 'Keycloak'],
    github: 'https://github.com/AnjeshDash/Restaurant-Review-Platform',
    icon: Search,
    color: '#10b981'
  },
  {
    id: 3,
    title: 'Secure Blog Platform Backend',
    description: '• Project Overview: A comprehensive tutorial for building a full-stack Blog Platform using Spring Boot (backend), React (frontend), PostgreSQL, Docker, and JWT-based authentication, designed as a step-by-step learning project.\n• Architecture & Tech Stack: The platform uses Spring Boot with Spring Data JPA and Spring Security, PostgreSQL (containerized via Docker), MapStruct for DTO mapping, Lombok for boilerplate reduction, and a React frontend served via npm.\n• Core Features: Includes user authentication with JWT, blog post creation and management with draft/published statuses, category and tag organization, RESTful API endpoints for CRUD operations, and frontend integration.\n• Development Setup: Detailed instructions for environment setup using JDK 21, Maven, Docker, Node.js, IntelliJ IDEA, and project generation via Spring Initializr with essential dependencies (Web, JPA, Security, PostgreSQL, Lombok, Validation, H2).\n• Module & Structure: Organized into modules covering domain modeling (User, Post, Category, Tag entities), repository layer, service layer, REST controllers, DTOs, mappers, error handling, and security configuration with JWT filters.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'JWT', 'MapStruct'],
    github: 'https://github.com/AnjeshDash/Blog-Platform',
    icon: FileText,
    color: '#f59e0b'
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextProject = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction < 0 ? 15 : -15,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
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
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my backend development work with production-ready implementations
          </p>
        </motion.div>

        {/* Projects Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Navigation buttons */}
          <button
            onClick={prevProject}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 z-20 p-3 rounded-full glass hover:bg-white/10 transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextProject}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 z-20 p-3 rounded-full glass hover:bg-white/10 transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Project Card */}
          <div className="relative h-[550px] sm:h-[480px] perspective-1000">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="glass-strong rounded-3xl p-6 sm:p-8 h-full flex flex-col">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div 
                        className="p-4 rounded-2xl"
                        style={{ backgroundColor: `${projects[activeIndex].color}20` }}
                      >
                        {(() => {
                          const IconComponent = projects[activeIndex].icon;
                          return <IconComponent className="w-8 h-8" style={{ color: projects[activeIndex].color }} />;
                        })()}
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {projects[activeIndex].title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {projects[activeIndex].tech.map((tech) => (
                            <span 
                              key={tech}
                              className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <a
                      href={projects[activeIndex].github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  </div>

                  {/* Project Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed flex-1 whitespace-pre-line">
                    {projects[activeIndex].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > activeIndex ? 1 : -1);
                  setActiveIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'w-8 bg-gradient-to-r from-blue-500 to-cyan-500' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Project Grid (Static view for larger screens) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:grid lg:grid-cols-3 gap-6 mt-16"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div 
                  className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${project.color}20` }}
                >
                  <project.icon className="w-6 h-6" style={{ color: project.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-white group-hover:text-gradient transition-all duration-300 line-clamp-2">
                    {project.title}
                  </h4>
                </div>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map((tech) => (
                  <span 
                    key={tech}
                    className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted-foreground">
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                View Code
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
