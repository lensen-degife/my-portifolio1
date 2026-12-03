import { motion, useReducedMotion } from 'framer-motion';
import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostgresql,
  SiSpringboot,
  SiNodedotjs,
  SiTailwindcss,
  SiDocker,
  SiTypescript,
  SiExpo,
  SiExpress,
  SiPrisma,
  SiVite,
  SiVercel,
  SiRender,
  SiInsomnia,
  SiApachemaven,
  SiZod,
  SiJsonwebtokens,
  SiMongodb,
} from 'react-icons/si';
import { FaJava, FaDatabase } from 'react-icons/fa';
import { Activity, Bug, Globe, ShieldCheck } from 'lucide-react';
import { revealBlock, staggerItem } from '../utils/motion';

const skillCategories = [
  {
    code: '01',
    title: 'Programming Languages',
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'JavaScript (ES6+)', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: SiCplusplus },
      { name: 'SQL', icon: FaDatabase },
    ],
  },
  {
    code: '02',
    title: 'Frontend & Mobile',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'React Native', icon: SiReact },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Responsive Design', icon: Globe },
    ],
  },
  {
    code: '03',
    title: 'Backend & APIs',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'REST APIs / HTTP', icon: Globe },
      { name: 'JWT Authentication', icon: SiJsonwebtokens },
      { name: 'Prisma ORM', icon: SiPrisma },
      { name: 'Zod Validation', icon: SiZod },
    ],
  },
  {
    code: '04',
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Neon PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Microsoft SQL Server', icon: FaDatabase },
    ],
  },
  {
    code: '05',
    title: 'Troubleshooting, Testing & Cloud',
    skills: [
      { name: 'API Testing (Insomnia)', icon: SiInsomnia },
      { name: 'Debugging & Error Handling', icon: Bug },
      { name: 'Health Checks & Monitoring', icon: Activity },
      { name: 'Schema & Request Validation', icon: ShieldCheck },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Docker', icon: SiDocker },
      { name: 'Vite', icon: SiVite },
      { name: 'Maven', icon: SiApachemaven },
      { name: 'Expo', icon: SiExpo },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Render', icon: SiRender },
    ],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
            03 // Skills & Technologies
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
            Technical Skills
          </h2>
          <p className="mt-4 text-black/60 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Languages, frameworks, databases, and deployment tools I use to build full-stack web apps, mobile tools, and backend services.
          </p>
        </motion.div>

        {/* Categories Stack */}
        <div className="space-y-10">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 sm:p-8 bg-ink/[0.045] border border-black/15 rounded-[4px]"
            >
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-black/15 gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-black">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-[#2f5bb8] uppercase tracking-wider">
                  {category.code}
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {category.skills.map((skill, idx) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      {...staggerItem(shouldReduceMotion, idx, 0.06)}
                      className="p-3 sm:p-3.5 bg-[#f8f8f3] border border-black/15 rounded-[4px] hover:border-[#2f5bb8] hover:bg-ink/[0.045] hover:-translate-y-0.5 transition-[transform,border-color,background-color] duration-200 ease-out flex items-center gap-3 cursor-default"
                    >
                      <Icon size={17} className="text-[#2f5bb8] flex-shrink-0" />
                      <span className="font-sans text-xs sm:text-sm font-medium text-black">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
