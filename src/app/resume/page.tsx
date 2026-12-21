import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ResumeClient } from "@/components/ResumeClient";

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
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>

        <ResumeClient hasHostedPdf={hasHostedPdf} />
      </div>
    </div>
  );
}
