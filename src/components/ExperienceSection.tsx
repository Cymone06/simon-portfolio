import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 lg:py-32 border-t border-zinc-200 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              03 / Experience &amp; Journey
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Growth through{" "}
              <span className="text-zinc-500 dark:text-zinc-400">
                shipping &amp; community.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="relative space-y-6 before:absolute before:left-3 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <div className="relative pl-9 sm:pl-16">
                {/* Timeline Node */}
                <span className="absolute left-1 sm:left-4 top-7 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-50 dark:bg-[#09090b] ring-2 ring-zinc-300 dark:ring-zinc-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-white" />
                </span>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 p-6 sm:p-8 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-2">
                        <Briefcase className="w-3 h-3" />
                        {item.type}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
                        {item.role}
                      </h3>
                      <p className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-mono">
                      <span className="inline-flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-2">
                    {item.achievements.map((ach) => (
                      <li
                        key={ach}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
