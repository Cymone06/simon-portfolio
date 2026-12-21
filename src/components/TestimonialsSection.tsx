import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-24 lg:py-28 border-t border-zinc-200 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Testimonials
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Trusted by{" "}
              <span className="text-zinc-500 dark:text-zinc-400">
                clients &amp; peers.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <figure className="h-full flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 p-6 sm:p-7">
                <div>
                  <Quote className="w-5 h-5 text-zinc-400 dark:text-zinc-600 mb-4" />
                  <blockquote className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                    {item.author}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {item.role} · {item.context}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
