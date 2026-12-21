import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-900 py-10 bg-zinc-50 dark:bg-[#09090b]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <p>
          © 2026{" "}
          <span className="text-zinc-900 dark:text-zinc-200 font-medium">
            {PROFILE.name}
          </span>
          . Crafted in {PROFILE.location}.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            LinkedIn
          </a>
          <Link
            href="/resume"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            Resume / CV
          </Link>
        </div>
      </div>
    </footer>
  );
}
