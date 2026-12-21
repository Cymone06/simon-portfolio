"use client";

import { useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { Download, FileUp, Trash2, FileText } from "lucide-react";

const STORAGE_KEY = "portfolio-resume-pdf-data";
const STORAGE_NAME_KEY = "portfolio-resume-pdf-name";
const RESUME_EVENT = "resume-pdf-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(RESUME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(RESUME_EVENT, callback);
  };
}

function getStoredUrl() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function getStoredName() {
  try {
    return localStorage.getItem(STORAGE_NAME_KEY) || "resume.pdf";
  } catch {
    return "resume.pdf";
  }
}

interface ResumeClientProps {
  hasHostedPdf: boolean;
}

export function ResumeClient({ hasHostedPdf }: ResumeClientProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const storedUrl = useSyncExternalStore(subscribe, getStoredUrl, () => "");
  const storedName = useSyncExternalStore(
    subscribe,
    getStoredName,
    () => "resume.pdf"
  );
  const [memoryUrl, setMemoryUrl] = useState<string | null>(null);
  const [memoryName, setMemoryName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const pdfUrl = memoryUrl || storedUrl || (hasHostedPdf ? "/resume.pdf" : null);
  const fileName = memoryUrl
    ? memoryName
    : storedUrl
      ? storedName
      : hasHostedPdf
        ? "resume.pdf"
        : "";

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please upload a valid PDF file (.pdf).");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError(
        "PDF is larger than 4MB. Please compress it or add it directly to public/resume.pdf."
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      if (!result) return;
      setMemoryUrl(result);
      setMemoryName(file.name);
      try {
        localStorage.setItem(STORAGE_KEY, result);
        localStorage.setItem(STORAGE_NAME_KEY, file.name);
        window.dispatchEvent(new Event(RESUME_EVENT));
      } catch {
        // Preview still works in memory even if localStorage quota is full
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setMemoryUrl(null);
    setMemoryName("");
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_NAME_KEY);
      window.dispatchEvent(new Event(RESUME_EVENT));
    } catch {
      // ignore
    }
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-5 sm:p-6">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
            Curriculum Vitae
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
            {pdfUrl
              ? `Showing: ${fileName}`
              : "Upload your CV as a PDF to preview and share it."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            {pdfUrl ? "Replace PDF" : "Upload PDF"}
          </button>

          {pdfUrl && (
            <>
              <a
                href={pdfUrl}
                download={fileName || "resume.pdf"}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-4 py-2 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
              {(memoryUrl || storedUrl) && (
                <button
                  type="button"
                  onClick={handleRemove}
                  aria-label="Remove uploaded PDF"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-rose-500 hover:border-rose-500/40 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* Viewer or Empty State */}
      {pdfUrl ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-xl">
          <iframe
            src={pdfUrl}
            title="CV PDF Preview"
            className="w-full h-[78vh] min-h-[520px] bg-white"
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/20 p-10 sm:p-16 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
            <FileText className="w-7 h-7" />
          </div>
          <h2 className="mt-5 text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white">
            No CV PDF uploaded yet
          </h2>
          <p className="mt-2 max-w-md mx-auto text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Click <span className="font-semibold text-zinc-900 dark:text-zinc-200">Upload PDF</span> to preview your CV here right away. To publish it permanently for all visitors on Vercel, place your PDF file at{" "}
            <code className="rounded bg-zinc-200 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-xs">
              public/resume.pdf
            </code>
            .
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            Choose PDF File
          </button>
        </div>
      )}
    </div>
  );
}
