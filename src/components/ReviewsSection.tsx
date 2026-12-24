import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../data/catalog';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="relative py-20 sm:py-24 border-b border-white/[0.07]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
              VERIFIED DEPLOYMENTS
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted by Engineering Teams Worldwide
            </h2>
          </div>
          <div className="font-mono text-xs text-zinc-400">
            <span className="text-amber-400 font-bold">4.9 / 5.0</span> average across 2,100+ verified buyers
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((rev) => (
            <article key={rev.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    {rev.metric}
                  </span>
                </div>

                <Quote className="mt-4 h-5 w-5 text-zinc-600" />
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">"{rev.quote}"</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-white">{rev.author}</div>
                  <div className="text-[11px] text-zinc-500">{rev.role}</div>
                </div>
                <span className="font-mono text-[10px] text-sky-400">{rev.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
