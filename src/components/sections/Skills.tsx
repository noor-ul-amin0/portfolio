"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGithubactions,
  SiGooglecloud,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import {
  TbBrain,
  TbDatabaseSearch,
  TbMessageChatbot,
  TbRobot,
  TbStack2,
  TbTerminal2,
} from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import SectionHeader from "@/components/ui/SectionHeader";
import { resumeData } from "@/data/resume";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const skillIcons: Record<string, IconType> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "Vue.js": SiVuedotjs,
  "Tailwind CSS": SiTailwindcss,
  "Shadcn/UI": SiShadcnui,
  "TanStack Query": SiReactquery,
  "React Hook Form": SiReacthookform,
  Zustand: TbStack2,
  Bootstrap: SiBootstrap,
  "HTML/CSS": SiHtml5,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  "Express.js": SiExpress,
  FastAPI: SiFastapi,
  RAG: TbDatabaseSearch,
  "AI Agents": TbRobot,
  LLMs: TbBrain,
  "Prompt Engineering": TbTerminal2,
  "AI Assistants": TbMessageChatbot,
  "Azure OpenAI": SiOpenai,
  "Vertex AI": SiGooglegemini,
  "Microsoft Azure": VscAzure,
  "Google Cloud": SiGooglecloud,
  AWS: FaAws,
  Docker: SiDocker,
  "GitHub Actions": SiGithubactions,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Redis: SiRedis,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-32 bg-dark-50 dark:bg-dark-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-100/50 dark:bg-primary-900/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-100/50 dark:bg-secondary-900/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="Skills & Expertise"
          subtitle="Technologies and tools I use to bring ideas to life"
        />

        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl mx-auto bg-white dark:bg-dark-800/50 rounded-2xl border border-dark-200 dark:border-dark-700 divide-y divide-dark-200 dark:divide-dark-700"
        >
          {resumeData.skills.map(({ category, skills }) => (
            <motion.div
              key={category}
              variants={fadeInUp}
              className="p-6 md:px-8 md:grid md:grid-cols-[11rem_1fr] md:gap-6"
            >
              <dt className="mb-4 md:mb-0 md:pt-2 font-semibold text-dark-900 dark:text-white">
                {category}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const Icon = skillIcons[skill];
                  return (
                    <span
                      key={skill}
                      className="group inline-flex items-center gap-2 px-3 py-2 bg-dark-50 dark:bg-dark-800 rounded-xl border border-dark-200 dark:border-dark-700 hover:border-primary-500/50 dark:hover:border-primary-500/50 text-sm font-medium text-dark-700 dark:text-dark-200 transition-colors duration-300"
                    >
                      {Icon && (
                        <Icon
                          aria-hidden
                          className="w-4 h-4 text-dark-500 dark:text-dark-400 group-hover:text-primary-500 transition-colors"
                        />
                      )}
                      {skill}
                    </span>
                  );
                })}
              </dd>
            </motion.div>
          ))}
        </motion.dl>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-dark-500 dark:text-dark-400 max-w-2xl mx-auto"
        >
          I&apos;m constantly learning and adapting to new technologies.
          Currently working on{" "}
          <span className="text-primary-600 dark:text-primary-400 font-medium">
            multimodal AI pipelines
          </span>{" "}
          and{" "}
          <span className="text-secondary-600 dark:text-secondary-400 font-medium">
            real-time, multi-tenant systems
          </span>
          .
        </motion.p>
      </div>
    </section>
  );
}
