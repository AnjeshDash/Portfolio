import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Download, ExternalLink, Code2, Database, 
  Server, Cloud, Layers, Cpu, Lock, Wrench,
  ChevronDown, ChevronUp, Award, BookOpen, Briefcase, Github
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: '#3b82f6',
    skills: ['Java', 'Python']
  },
  {
    title: 'Backend Frameworks',
    icon: Server,
    color: '#10b981',
    skills: ['Spring Boot', 'Spring Security', 'MapStruct']
  },
  {
    title: 'Messaging & Communication',
    icon: Layers,
    color: '#8b5cf6',
    skills: ['Apache Kafka']
  },
  {
    title: 'Databases & Search',
    icon: Database,
    color: '#06b6d4',
    skills: ['PostgreSQL', 'H2', 'SQLite', 'Elasticsearch', 'SQL']
  },
  {
    title: 'Security',
    icon: Lock,
    color: '#f59e0b',
    skills: ['Keycloak', 'OAuth2', 'JWT', 'RBAC']
  },
  {
    title: 'Containerization & Cloud',
    icon: Cloud,
    color: '#ec4899',
    skills: ['Docker']
  },
  {
    title: 'Tools & Libraries',
    icon: Wrench,
    color: '#6366f1',
    skills: ['Git', 'Maven', 'Gradle', 'Jackson', 'REST API Design', 'Distributed Systems']
  }
];

const projects = [
  {
    title: 'Event Management & Ticketing System',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Keycloak'],
    description: 'Created an end-to-end event management platform leveraging Spring Boot, PostgreSQL, and secure REST APIs. Structured domain models, DTOs, and MapStruct mappers to reinforce clean architecture and scalability. Enabled authentication, authorization, and role-based access control via Keycloak and Spring Security. Orchestrated ticket purchasing, QR code generation, and validation workflows with thorough API testing.',
    github: 'https://github.com/AnjeshDash/Event-Ticket-Platform',
    icon: Briefcase,
    color: '#3b82f6'
  },
  {
    title: 'Restaurant Review Platform',
    tech: ['Java', 'Spring Boot', 'Elasticsearch', 'Keycloak'],
    description: 'Established a secure backend enforcing authentication and role-based authorization using Keycloak. Formulated REST APIs for restaurant listings, reviews, users, and media management. Activated Elasticsearch to deliver optimized full-text and geo-based restaurant discovery.',
    github: 'https://github.com/AnjeshDash/Restaurant-Review-Platform',
    icon: Database,
    color: '#10b981'
  },
  {
    title: 'Secure Blog Platform Backend',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'JWT', 'MapStruct'],
    description: 'Authored REST APIs for users, posts, categories, and tags with JWT-based access control. Modeled relational entities, repositories, validation layers, and global exception handling. Applied clean architecture practices through DTO mapping, secure endpoint design, and test stabilization.',
    github: 'https://github.com/AnjeshDash/Blog-Platform',
    icon: Lock,
    color: '#f59e0b'
  }
];

const experiences = [
  {
    company: 'Walmart USA',
    program: 'Advanced Software Engineering Virtual Experience Program (Forage)',
    date: 'February 2026',
    certificate: 'https://www.theforage.com/completion-certificates/prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_ZPd9hZwFWthXeyR9Z_1769890327285_completion_certificate.pdf',
    highlights: [
      'Completed Walmart\'s Advanced Software Engineering simulation involving cross-team problem solving',
      'Devised a custom heap data structure in Java to support shipping optimization use cases',
      'Outlined UML class diagrams for configurable data processors supporting multiple modes',
      'Planned an ER database schema aligned with Walmart\'s pet department data requirements'
    ],
    icon: Award,
    color: '#0071ce'
  },
  {
    company: 'JPMorganChase',
    program: 'Software Engineering Job Simulation (Forage)',
    date: 'January 2026',
    certificate: 'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_ZPd9hZwFWthXeyR9Z_1769834185286_completion_certificate.pdf',
    highlights: [
      'Connected Apache Kafka consumers to process and deserialize event-driven messages',
      'Validated transactions, entity mappings, and balance reconciliation using Spring Data JPA and H2',
      'Incorporated external REST-based Incentive APIs into transactional workflows',
      'Verified REST endpoint behavior through Maven test execution and debugger inspection'
    ],
    icon: Award,
    color: '#0066b2'
  }
];

const education = [
  {
    school: 'Bennett University',
    location: 'Greater Noida',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2022 – 2026',
    grade: 'CGPA: 7.56/10',
    icon: BookOpen,
    color: '#3b82f6'
  },
  {
    school: 'Sri Chaitanya Junior Kalasala',
    degree: '12th (TSBIE)',
    period: '2020 – 2021',
    grade: '93.6%',
    icon: BookOpen,
    color: '#10b981'
  },
  {
    school: 'Army Public School, Golkonda',
    degree: '10th (CBSE)',
    period: '2018 – 2019',
    grade: '81%',
    icon: BookOpen,
    color: '#8b5cf6'
  }
];

const achievements = [
  { label: 'LeetCode', value: '100+ problems solved', icon: Code2 },
  { label: 'Smart India Hackathon', value: 'Top 100 teams (300+)', icon: Award }
];

export default function Resume() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'skills' | 'projects' | 'experience' | 'education'>('skills');

  const toggleSkill = (title: string) => {
    setExpandedSkill(expandedSkill === title ? null : title);
  };

  return (
    <section 
      id="resume" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-blue-400 font-medium mb-4">
            Resume
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient">Professional Profile</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            A comprehensive overview of my skills, projects, experience, and education
          </p>
          
          {/* Download Resume Button */}
          <motion.a
            href="/Anjesh_Backend_resume.pdf"
            download
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {[
            { id: 'skills', label: 'Skills', icon: Cpu },
            { id: 'projects', label: 'Projects', icon: Code2 },
            { id: 'experience', label: 'Experience', icon: Briefcase },
            { id: 'education', label: 'Education', icon: BookOpen }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                  : 'glass text-muted-foreground hover:text-white hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {/* Skills Tab */}
          {activeTab === 'skills' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="glass rounded-2xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleSkill(category.title)}
                      className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="p-2.5 rounded-xl"
                          style={{ backgroundColor: `${category.color}20` }}
                        >
                          <category.icon className="w-5 h-5" style={{ color: category.color }} />
                        </div>
                        <span className="font-semibold text-white text-sm">{category.title}</span>
                      </div>
                      {expandedSkill === category.title ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </button>
                    
                    <motion.div
                      initial={false}
                      animate={{ 
                        height: expandedSkill === category.title ? 'auto' : 0,
                        opacity: expandedSkill === category.title ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5">
                        <div className="flex flex-wrap gap-2">
                          {category.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1.5 rounded-lg text-sm"
                              style={{ 
                                backgroundColor: `${category.color}15`,
                                color: category.color
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8 glass-strong rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  Achievements
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.label} className="flex items-center gap-3 p-4 rounded-xl glass">
                      <achievement.icon className="w-5 h-5 text-blue-400" />
                      <div>
                        <p className="text-sm text-muted-foreground">{achievement.label}</p>
                        <p className="text-white font-medium">{achievement.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-strong rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div 
                      className="p-4 rounded-xl flex-shrink-0"
                      style={{ backgroundColor: `${project.color}20` }}
                    >
                      <project.icon className="w-8 h-8" style={{ color: project.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                          {project.title}
                        </h3>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-sm text-white hover:bg-white/10 transition-colors w-fit"
                        >
                          <Github className="w-4 h-4" />
                          View Code on GitHub
                        </a>
                      </div>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-xs bg-white/5 text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Experience Tab */}
          {activeTab === 'experience' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-strong rounded-2xl p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div 
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: `${exp.color}20` }}
                      >
                        <exp.icon className="w-6 h-6" style={{ color: exp.color }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                        <p className="text-sm text-blue-400">{exp.program}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">{exp.date}</span>
                      <a
                        href={exp.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium hover:opacity-80 transition-opacity"
                        style={{ 
                          backgroundColor: `${exp.color}20`,
                          color: exp.color
                        }}
                      >
                        <ExternalLink className="w-3 h-3" />
                        Certificate
                      </a>
                    </div>
                  </div>
                  <ul className="space-y-2 ml-4">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <div 
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: exp.color }}
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Education Tab */}
          {activeTab === 'education' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={edu.school}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div 
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: `${edu.color}20` }}
                      >
                        <edu.icon className="w-6 h-6" style={{ color: edu.color }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{edu.school}</h3>
                        <p className="text-sm text-muted-foreground">{edu.degree}</p>
                        {'location' in edu && edu.location && (
                          <p className="text-xs text-muted-foreground">{edu.location}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-muted-foreground">{edu.period}</span>
                      <p 
                        className="text-sm font-medium mt-1"
                        style={{ color: edu.color }}
                      >
                        {edu.grade}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
