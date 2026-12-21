"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Code2, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const CATEGORIES: Array<"All" | Project["category"]> = [
  "All",
  "Full Stack",
  "Frontend & UI",
  "Mobile & Systems",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | Project["category"]
  >("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 lg:py-32 border-t border-zinc-200 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                02 / Featured Projects
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Selected{" "}
                <span className="text-zinc-500 dark:text-zinc-400">
                  builds &amp; work.
                </span>
              </h2>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950"
                        : "border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <article className="group h-full flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200">
                {/* Minimalist Header */}
                <div className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-900/70 p-6 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-1 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Featured
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        Case Study
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                          Live Demo
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                          <Code2 className="w-4 h-4" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-3">
              {selectedProject.category}
            </span>
            <h3
              id="case-study-title"
              className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white pr-10"
            >
              {selectedProject.title}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {selectedProject.subtitle}
            </p>

            <div className="mt-6 space-y-5 text-sm sm:text-base">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                  The Challenge
                </h4>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedProject.caseStudy.challenge}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                  The Solution
                </h4>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedProject.caseStudy.solution}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                  Outcome &amp; Impact
                </h4>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedProject.caseStudy.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-4">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                >
                  Visit Live Demo
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  View Source
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
