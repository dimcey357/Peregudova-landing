import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

export default function TestimonialsSection() {
  const { t } = useLang();
  const testimonials = t('testimonials.list') as { name: string; text: string; service: string }[];
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('testimonials.sectionTitle')}
        </h2>

        {/* Desktop grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item, i) => (
            <TestimonialCard key={i} {...item} />
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <TestimonialCard {...testimonials[current]} />
          <div className="mt-6 flex items-center justify-center gap-4">
            <button onClick={prev} className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label={t('aria.prevReview') as string}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`h-2 w-2 rounded-full transition-colors ${i === current ? 'bg-primary' : 'bg-muted'}`} aria-label={t('aria.reviewN', { n: String(i + 1) }) as string} />
              ))}
            </div>
            <button onClick={next} className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label={t('aria.nextReview') as string}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://g.page/r/YOUR_GOOGLE_REVIEW_LINK"
            target="_blank"
            rel="noopener"
            className="btn-outline text-sm"
          >
            <ExternalLink className="h-4 w-4" />
            {t('testimonials.googleReview')}
          </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ name, text, service }: { name: string; text: string; service: string }) {
  return (
    <div className="card-glass flex flex-col">
      <div className="mb-3 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
        ))}
      </div>
      <blockquote className="mb-4 flex-1 text-sm italic leading-relaxed text-secondary-foreground">
        &ldquo;{text}&rdquo;
      </blockquote>
      <div className="border-t border-border/50 pt-3">
        <p className="font-medium text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">{service}</p>
      </div>
    </div>
  );
}
