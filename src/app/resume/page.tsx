import Link from "next/link";
import { ArrowLeft, Globe, Mail, MapPin } from "lucide-react";
import { EXPERIENCE, PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";

export const metadata = {
  title: `Resume / CV — ${PROFILE.name}`,
  description: `Curriculum Vitae of ${PROFILE.name}, ${PROFILE.title} based in ${PROFILE.location}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#06070d] py-10 px-4 sm:px-8 print:bg-white print:p-0">
      {/* Top Action Bar */}
      <div className="no-print max-w-4xl mx-auto mb-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
        <PrintButton />
      </div>

      {/* Printable Resume Sheet */}
      <main className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-white text-slate-900 p-5 sm:p-12 shadow-2xl print:rounded-none print:border-0 print:shadow-none print:p-6">
        {/* Header */}
        <header className="border-b border-slate-200 pb-6 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="text-lg font-semibold text-violet-700 mt-1">
              {PROFILE.title}
            </p>
          </div>
          <div className="text-sm text-slate-600 space-y-1 sm:text-right">
            <p className="inline-flex items-center gap-1.5 sm:justify-end">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              {PROFILE.location}
            </p>
            <p className="flex items-center gap-1.5 sm:justify-end">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              {PROFILE.email}
            </p>
            <p className="flex items-center gap-1.5 sm:justify-end">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              github.com/{PROFILE.handle}
            </p>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {PROFILE.tagline} {PROFILE.bio[1]}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-3">
            Experience &amp; Leadership
          </h2>
          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <div key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-slate-900">
                    {item.role} —{" "}
                    <span className="font-semibold text-slate-700">
                      {item.organization}
                    </span>
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                <ul className="mt-1.5 list-disc list-inside text-sm text-slate-700 space-y-0.5">
                  {item.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mb-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-3">
            Key Projects
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-slate-200 p-3.5"
              >
                <h3 className="font-bold text-sm text-slate-900">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {project.description}
                </p>
                <p className="text-[11px] font-mono text-violet-700 mt-2">
                  {project.tech.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Education */}
        <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.title}>
                  <span className="font-semibold text-slate-900">{cat.title}:</span>{" "}
                  {cat.items.map((i) => i.name).join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">
              Education
            </h2>
            <p className="font-bold text-sm text-slate-900">
              {PROFILE.education.program}
            </p>
            <p className="text-sm text-slate-700">
              {PROFILE.education.institution} ({PROFILE.education.location})
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Status: {PROFILE.education.status}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
