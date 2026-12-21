import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export const metadata = {
  title: `Resume / CV — ${PROFILE.name}`,
  description: `Download or view the PDF Curriculum Vitae of ${PROFILE.name}.`,
};

export default function ResumePage() {
  const hasHostedPdf = fs.existsSync(
    path.join(process.cwd(), "public", "resume.pdf")
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] bg-grid-pattern py-8 sm:py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          {hasHostedPdf && (
            <a
              href="/resume.pdf"
              download={`${PROFILE.shortName.replace(/\s+/g, "_")}_CV.pdf`}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-5 py-2 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          )}
        </div>

        {hasHostedPdf ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-xl">
            <iframe
              src="/resume.pdf"
              title={`${PROFILE.name} — CV`}
              className="w-full h-[80vh] min-h-[520px] bg-white"
            />
          </div>
        ) : (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-10 sm:p-16 text-center">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
              <FileText className="w-7 h-7" />
            </div>
            <h1 className="mt-5 text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              CV Coming Soon
            </h1>
            <p className="mt-2 max-w-md mx-auto text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              My latest PDF resume is being finalized. In the meantime, feel free to reach out directly via the contact section.
            </p>
            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-zinc-950 dark:bg-white px-6 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              Contact Me
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
