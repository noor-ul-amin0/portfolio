"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiCalendar,
  FiChevronDown,
  FiExternalLink,
  FiMapPin,
} from "react-icons/fi";
import { HiAcademicCap } from "react-icons/hi";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  resumeData,
  Education,
  Experience as ExperienceType,
  ExperienceProduct,
} from "@/data/resume";
import { fadeInUp } from "@/lib/animations";

const VISIBLE_ACHIEVEMENTS = 3;
const VISIBLE_TECH = 8;

const cardClass =
  "bg-white dark:bg-dark-800 rounded-2xl p-6 border border-dark-200 dark:border-dark-700 shadow-sm hover:shadow-lg hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all duration-300";

// Bolds a short leading label, e.g. "POS System: billing with..."
function Achievement({ text }: { text: string }) {
  const [, label, rest] = text.match(/^([^:.,]{3,30}): (.+)$/) ?? [];
  if (!label) return <span>{text}</span>;
  return (
    <span>
      <strong className="font-semibold text-dark-800 dark:text-dark-100">
        {label}:
      </strong>{" "}
      {rest}
    </span>
  );
}

function ProductCard({ product }: { product: ExperienceProduct }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenAchievements = product.achievements.length - VISIBLE_ACHIEVEMENTS;
  const hiddenTech = product.techStack.length - VISIBLE_TECH;
  const canExpand = hiddenAchievements > 0 || hiddenTech > 0;

  const achievements = expanded
    ? product.achievements
    : product.achievements.slice(0, VISIBLE_ACHIEVEMENTS);
  const techStack = expanded
    ? product.techStack
    : product.techStack.slice(0, VISIBLE_TECH);

  return (
    <motion.article
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className={cardClass}>
        <h5 className="text-lg font-bold text-dark-900 dark:text-white">
          {product.url ? (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              {product.name}
              <FiExternalLink className="w-4 h-4 text-primary-500" />
            </a>
          ) : (
            product.name
          )}
        </h5>
        <p className="text-sm text-dark-500 dark:text-dark-400 mt-1 mb-4">
          {product.description}
        </p>

        <ul className="space-y-2 mb-5">
          {achievements.map((achievement) => (
            <li
              key={achievement}
              className="flex items-start gap-3 text-sm leading-relaxed text-dark-600 dark:text-dark-300"
            >
              <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 shrink-0" />
              <Achievement text={achievement} />
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 text-xs font-medium rounded-lg"
            >
              {tech}
            </span>
          ))}
          {!expanded && hiddenTech > 0 && (
            <span className="text-xs text-dark-500 dark:text-dark-400">
              +{hiddenTech}
            </span>
          )}
        </div>

        {canExpand && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={`${expanded ? "Show less" : "Show all details"} for ${product.name}`}
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline cursor-pointer"
          >
            {expanded ? "Show less" : "Show all details"}
            <FiChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>
    </motion.article>
  );
}

interface TimelineRowProps {
  title: string;
  organisation: string;
  website?: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  children: React.ReactNode;
}

function TimelineRow({
  title,
  organisation,
  website,
  location,
  startDate,
  endDate,
  current = false,
  children,
}: TimelineRowProps) {
  return (
    <li className="relative pl-8 lg:pl-10 lg:grid lg:grid-cols-12 lg:gap-8">
      <span
        className={`absolute left-0 top-1.5 w-4 h-4 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 ring-4 ${
          current
            ? "ring-primary-500/30"
            : "ring-white dark:ring-dark-950"
        }`}
      />

      {/* Role details stay in view while its projects scroll past */}
      <div className="lg:col-span-4 mb-6 lg:mb-0">
        <div className="lg:sticky lg:top-28">
          {current && (
            <span className="inline-block mb-2 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full">
              Current
            </span>
          )}
          <h4 className="text-xl font-bold text-dark-900 dark:text-white">
            {title}
          </h4>
          <p className="mt-1 font-medium text-primary-600 dark:text-primary-400">
            {website ? (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:underline"
              >
                {organisation}
                <FiExternalLink className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              organisation
            )}
          </p>
          <div className="mt-3 flex flex-wrap lg:flex-col gap-x-4 gap-y-1 text-sm text-dark-500 dark:text-dark-400">
            <span className="flex items-center gap-2">
              <FiCalendar className="w-3.5 h-3.5" />
              {startDate} – {endDate}
            </span>
            <span className="flex items-center gap-2">
              <FiMapPin className="w-3.5 h-3.5" />
              {location}
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-6">{children}</div>
    </li>
  );
}

function ExperienceRow({ item }: { item: ExperienceType }) {
  return (
    <TimelineRow
      title={item.role}
      organisation={item.company}
      website={item.companyWebsite}
      location={item.location}
      startDate={item.startDate}
      endDate={item.endDate}
      current={item.current}
    >
      {item.products.map((product) => (
        <ProductCard key={product.name} product={product} />
      ))}
    </TimelineRow>
  );
}

function EducationRow({ item }: { item: Education }) {
  return (
    <TimelineRow
      title={item.degree}
      organisation={item.institution}
      website={item.website}
      location={item.location}
      startDate={item.startDate}
      endDate={item.endDate}
    >
      <div className={cardClass}>
        <p className="text-sm text-dark-600 dark:text-dark-300">
          <span className="font-medium">Field of Study:</span> {item.field}
        </p>
      </div>
    </TimelineRow>
  );
}

interface TimelineProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

function Timeline({ title, icon, children }: TimelineProps) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-dark-900 dark:text-white mb-8 flex items-center gap-3">
        <span className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400">
          {icon}
        </span>
        {title}
      </h3>
      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-secondary-500 to-transparent" />
        <ol className="space-y-12">{children}</ol>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-32 bg-white dark:bg-dark-950 relative"
    >
      {/* Clipped here, not on the section, so the sticky column keeps working */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-100/30 dark:bg-primary-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-100/30 dark:bg-secondary-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="Experience & Education"
          subtitle="My professional journey and academic background"
        />

        <div className="space-y-20">
          <Timeline
            title="Work Experience"
            icon={<FiBriefcase className="w-5 h-5" />}
          >
            {resumeData.experience.map((item) => (
              <ExperienceRow key={item.id} item={item} />
            ))}
          </Timeline>

          <Timeline
            title="Education"
            icon={<HiAcademicCap className="w-6 h-6" />}
          >
            {resumeData.education.map((item) => (
              <EducationRow key={item.id} item={item} />
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  );
}
