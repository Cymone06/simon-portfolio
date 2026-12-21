import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 lg:py-32 border-t border-zinc-200 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              04 / Skills &amp; Tech Stack
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Tools I use to{" "}
              <span className="text-zinc-500 dark:text-zinc-400">
                ship ideas fast.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 80}>
              <div className="h-full rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 p-6 sm:p-7 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all flex flex-col justify-between">
                <div>
                  <div className="inline-block rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-5">
                    {group.title}
                  </div>

                  <div className="space-y-2.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/70 bg-zinc-50 dark:bg-zinc-950/60 px-4 py-3 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                      >
                        <span className="font-medium text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-zinc-500">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
