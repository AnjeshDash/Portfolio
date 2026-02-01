import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Briefcase, Trophy, Code, ExternalLink } from 'lucide-react';

const education = [
  {
    school: 'Bennett University',
    location: 'Greater Noida',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2022 – 2026',
    grade: 'CGPA: 7.56/10',
    icon: GraduationCap,
    color: '#3b82f6'
  },
  {
    school: 'Sri Chaitanya Junior Kalasala',
    degree: '12th (TSBIE)',
    period: '2020 – 2021',
    grade: '93.6%',
    icon: GraduationCap,
    color: '#10b981'
  },
  {
    school: 'Army Public School, Golkonda',
    degree: '10th (CBSE)',
    period: '2018 – 2019',
    grade: '81%',
    icon: GraduationCap,
    color: '#8b5cf6'
  }
];

const experiences = [
  {
    company: 'Walmart USA',
    program: 'Advanced Software Engineering Virtual Experience Program (Forage)',
    date: 'February 2026',
    certificate: 'https://www.theforage.com/completion-certificates/prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_ZPd9hZwFWthXeyR9Z_1769890327285_completion_certificate.pdf',
    highlights: [
      'Completed the Advanced Software Engineering Job Simulation where I solved difficult technical projects for a variety of teams at Walmart.',
      'Developed a novel version of a heap data structure in Java for Walmart’s shipping department, showcasing strong problem-solving and algorithmic skills.',
      'Designed a UML class diagram for a data processor, considering different operating modes and database connections.',
      'Created an entity relationship diagram to design a new database accounting for all requirements provided by Walmart’s pet department.'
    ],
    icon: Briefcase,
    color: '#0071ce'
  },
  {
    company: 'JPMorganChase',
    program: 'Software Engineering Job Simulation (Forage)',
    date: 'January 2026',
    certificate: 'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_ZPd9hZwFWthXeyR9Z_1769834185286_completion_certificate.pdf',
    highlights: [
      'Integrated Kafka into a Spring Boot microservice to consume and deserialize high-volume transaction messages using a configurable topic and embedded Kafka test framework.',
      'Implemented transaction validation and persistence logic with Spring Data JPA and an H2 SQL database, including entity modeling and balance updates across relational User records.',
      'Connected the service to an external REST Incentive API using RestTemplate, processing incentive responses and incorporating them into transactional workflows.',
      'Developed a REST endpoint for querying user balances, returning JSON responses through a Spring controller while maintaining clean architectural boundaries.',
      'Verified system behavior using Maven test suites and debugger-driven inspection, ensuring reliability across message ingestion, database operations, and external API interactions.'
    ],
    icon: Briefcase,
    color: '#0066b2'
  }
];

const achievements = [
  {
    title: 'LeetCode',
    description: 'Solved 100+ problems on data structures and algorithms',
    icon: Code,
    color: '#f59e0b'
  },
  {
    title: 'Smart India Hackathon',
    description: 'Ranked among top 100 teams out of 300+ at college level',
    icon: Trophy,
    color: '#3b82f6'
  }
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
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
            Background
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Virtual <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Industry simulations and virtual engineering programs
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Experience Section */}
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="glass-strong rounded-2xl p-6 lg:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div 
                    className="p-4 rounded-xl"
                    style={{ backgroundColor: `${exp.color}20` }}
                  >
                    <exp.icon className="w-6 h-6" style={{ color: exp.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.company}</h3>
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
              <ul className="space-y-3">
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

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-blue-400" />
              Education
            </h3>
            
            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.school}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="glass rounded-xl p-5 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-2.5 rounded-lg"
                        style={{ backgroundColor: `${edu.color}20` }}
                      >
                        <edu.icon className="w-4 h-4" style={{ color: edu.color }} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{edu.school}</h4>
                        <p className="text-sm text-muted-foreground">{edu.degree}</p>
                      </div>
                    </div>
                    <div className="text-right sm:text-right">
                      <span className="text-sm text-muted-foreground">{edu.period}</span>
                      <p 
                        className="text-sm font-medium"
                        style={{ color: edu.color }}
                      >
                        {edu.grade}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-amber-400" />
              Achievements
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="glass rounded-xl p-5 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="p-2.5 rounded-lg"
                      style={{ backgroundColor: `${achievement.color}20` }}
                    >
                      <achievement.icon className="w-5 h-5" style={{ color: achievement.color }} />
                    </div>
                    <h4 className="font-semibold text-white">{achievement.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground ml-12">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
