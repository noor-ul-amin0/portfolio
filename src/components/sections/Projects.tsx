"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import ProjectVisual from "@/components/sections/ProjectVisual";
import SectionHeader from "@/components/ui/SectionHeader";
import { resumeData, Project } from "@/data/resume";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";

// Unique technologies, most used across projects first
const technologyCounts = new Map<string, number>();
for (const tech of resumeData.projects.flatMap((p) => p.technologies)) {
  technologyCounts.set(tech, (technologyCounts.get(tech) ?? 0) + 1);
}
const allTechnologies = Array.from(technologyCounts.keys()).sort(
  (a, b) =>
    technologyCounts.get(b)! - technologyCounts.get(a)! || a.localeCompare(b),
);

interface ProjectCardProps {
  project: Project;
  index: number;
  className: string;
  wide: boolean;
}

function ProjectCard({ project, index, className, wide }: ProjectCardProps) {
  return (
    <motion.article
      layout
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, delay: (index % 3) * 0.1 }}
      className={`group ${className}`}
    >
      <div
        className={`h-full flex flex-col bg-white dark:bg-dark-800 rounded-2xl border border-dark-200 dark:border-dark-700 overflow-hidden hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10 ${
          wide ? "lg:flex-row" : ""
        }`}
      >
        <div
          className={`shrink-0 ${wide ? "h-52 lg:h-auto lg:w-1/2 lg:min-h-80" : "h-52"}`}
        >
          <ProjectVisual projectId={project.id} />
        </div>

        <div
          className={`flex flex-col flex-1 p-6 ${wide ? "lg:p-10 lg:justify-center" : ""}`}
        >
          <h3
            className={`font-bold text-dark-900 dark:text-white ${wide ? "text-2xl lg:text-3xl" : "text-xl"}`}
          >
            {project.title}
          </h3>
          <p className="mt-1 mb-3 text-sm font-medium text-primary-600 dark:text-primary-400">
            {project.description}
          </p>
          <p
            className={`text-dark-600 dark:text-dark-300 mb-5 leading-relaxed ${wide ? "" : "text-sm"}`}
          >
            {project.longDescription}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 text-xs font-medium rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className={`flex gap-5 pt-5 ${wide ? "" : "mt-auto"}`}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title}`}
                  className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Visit site
                  <FiExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Source
                  <FiGithub className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// Lead project full width, other featured ones in halves, the rest in thirds.
// Filtered results are all halves so they never leave odd gaps.
function getSpan(project: Project, index: number, isFiltered: boolean) {
  if (isFiltered) return "lg:col-span-3";
  if (index === 0) return "md:col-span-2 lg:col-span-6";
  return project.featured ? "lg:col-span-3" : "lg:col-span-2";
}

export default function Projects() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const filteredProjects = selectedTech
    ? resumeData.projects.filter((project) =>
        project.technologies.includes(selectedTech),
      )
    : resumeData.projects;

  return (
    <section
      id="projects"
      className="py-20 md:py-32 bg-dark-50 dark:bg-dark-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary-100/30 dark:bg-primary-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-secondary-100/30 dark:bg-secondary-900/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of projects I've worked on throughout my career"
        />

        {/* Filter buttons */}
        <motion.div
          className="mb-12 flex flex-wrap justify-center gap-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.button
            variants={scaleIn}
            onClick={() => setSelectedTech(null)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              selectedTech === null
                ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                : "bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700 hover:border-primary-500/50 dark:hover:border-primary-500/50"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All Projects
          </motion.button>
          {allTechnologies.slice(0, 8).map((tech) => (
            <motion.button
              key={tech}
              variants={scaleIn}
              onClick={() =>
                setSelectedTech(tech === selectedTech ? null : tech)
              }
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedTech === tech
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                  : "bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700 hover:border-primary-500/50 dark:hover:border-primary-500/50"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tech}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                wide={!selectedTech && index === 0}
                className={getSpan(project, index, selectedTech !== null)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No projects message */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-dark-500 dark:text-dark-400">
              No projects found with the selected technology.
            </p>
            <button
              onClick={() => setSelectedTech(null)}
              className="mt-4 text-primary-600 dark:text-primary-400 hover:underline"
            >
              Clear filter
            </button>
          </motion.div>
        )}

        {/* More projects note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-dark-500 dark:text-dark-400">
            These are some highlights from my professional work. Many projects
            are under NDA or part of larger enterprise systems.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
