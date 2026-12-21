import {
  Cpu,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Palette,
  PenTool,
  Smartphone,
  Trophy,
} from "lucide-react";
import { PROFILE, SERVICES } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function ServiceIcon({ name }: { name: string }) {
  const cls = "w-5 h-5 text-zinc-700 dark:text-zinc-200";
  switch (name) {
    case "globe":
      return <Globe className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "pen-tool":
      return <PenTool className={cls} />;
    default:
      return <Cpu className={cls} />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 lg:py-32 border-t border-zinc-200 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                01 / About Me
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Code meets{" "}
                <span className="text-zinc-500 dark:text-zinc-400">
                  thoughtful design.
                </span>
              </h2>
            </div>
            <a
              href={PROFILE.socials.company}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-500 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              Visit Aura Digital Hub
              <ExternalLink className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            </a>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 mb-14">
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="h-full rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 p-7 sm:p-9 space-y-5">
              {PROFILE.bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              <div className="pt-2 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  <Trophy className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                  Hackathon &amp; Coding Club Builder
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  Maintainable Architecture &amp; Clean UI
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={160}>
            <div className="h-full rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-white">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <p className="mt-5 text-xs font-mono uppercase tracking-widest text-zinc-500">
                  Education
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
                  {PROFILE.education.program}
                </h3>
                <p className="mt-1 text-zinc-600 dark:text-zinc-300 font-medium">
                  {PROFILE.education.institution}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
                <span>{PROFILE.education.location}</span>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {PROFILE.education.status}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* What I Offer Bento Grid */}
        <Reveal delay={200}>
          <h3 className="text-xl sm:text-2xl font-bold mb-6 text-zinc-950 dark:text-white">
            What I Offer
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 p-6 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-all duration-200"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mb-4 group-hover:border-zinc-300 dark:group-hover:border-zinc-700">
                  <ServiceIcon name={service.icon} />
                </div>
                <h4 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  {service.title}
                </h4>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
