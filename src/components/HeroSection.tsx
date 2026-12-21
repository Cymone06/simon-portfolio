import Link from "next/link";
import { ArrowRight, Download, MapPin, Terminal, ExternalLink } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-24 pb-14 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Subtle monochrome top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.04),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_65%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-6 sm:space-y-7">
            {/* Availability & Location Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 px-4 py-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-200">
                <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                {PROFILE.location}
              </span>
            </div>

            {/* High-Contrast Minimalist Headline */}
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                {PROFILE.name}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.85rem] font-extrabold leading-[1.08] tracking-tight text-zinc-950 dark:text-white">
                Building clean,{" "}
                <span className="text-zinc-500 dark:text-zinc-400">purposeful</span>{" "}
                digital products.
              </h1>
              <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                <span className="text-zinc-950 dark:text-zinc-100 font-medium">
                  {PROFILE.title}
                </span>
                . {PROFILE.tagline}
              </p>
            </div>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row flex-wrap sm:items-center gap-3 sm:gap-4 pt-1">
              <a
                href="#projects"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-zinc-950 dark:bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-all"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                href="/resume"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 px-6 py-3.5 text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all"
              >
                <Download className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                View / Download CV
              </Link>

              <a
                href={PROFILE.socials.company}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Book a Service
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Quick Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/40 px-4 py-3"
                >
                  <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Minimalist Developer Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/90 p-5 sm:p-7 shadow-xl dark:shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                  <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                  cymone.config.ts
                </span>
              </div>

              <pre className="mt-5 text-xs sm:text-sm font-mono leading-relaxed text-zinc-600 dark:text-zinc-400 overflow-x-auto">
                <code>
                  <span className="text-zinc-900 dark:text-zinc-200">const</span>{" "}
                  <span className="text-zinc-950 dark:text-white font-semibold">
                    developer
                  </span>{" "}
                  = {"{\n"}
                  {"  "}name:{" "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;{PROFILE.name}&quot;
                  </span>
                  ,{"\n"}
                  {"  "}handle:{" "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;@{PROFILE.handle}&quot;
                  </span>
                  ,{"\n"}
                  {"  "}location:{" "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;{PROFILE.location}&quot;
                  </span>
                  ,{"\n"}
                  {"  "}stack: [
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;Next.js&quot;
                  </span>
                  ,{" "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;TypeScript&quot;
                  </span>
                  ,{"\n"}
                  {"          "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;Node.js&quot;
                  </span>
                  ,{" "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;Tailwind&quot;
                  </span>
                  ],{"\n"}
                  {"  "}passion:{" "}
                  <span className="text-zinc-800 dark:text-zinc-200">
                    &quot;Clean code + Design&quot;
                  </span>
                  ,{"\n"}
                  {"  "}openForWork:{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    true
                  </span>
                  {"\n"}
                  {"}"};
                </code>
              </pre>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 px-4 py-3">
                <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Aura Digital Hub Founder
                </span>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-zinc-950 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  Let&apos;s Talk →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
