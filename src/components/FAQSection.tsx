import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const { t, lang } = useLang();
  const faqList = t('faq.list') as { q: string; a: string }[];
  const [openIndex, setOpenIndex] = useState(0);

  const half = Math.ceil(faqList.length / 2);
  const col1 = faqList.slice(0, half);
  const col2 = faqList.slice(half);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? -1 : i);

  return (
    <section id="faq" className="section-padding">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('faq.sectionTitle')}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {col1.map((item, i) => (
              <FAQItem key={i} {...item} isOpen={openIndex === i} onToggle={() => toggle(i)} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {col2.map((item, i) => (
              <FAQItem key={i + half} {...item} isOpen={openIndex === i + half} onToggle={() => toggle(i + half)} />
            ))}
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqList.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </section>
  );
}

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="card-glass">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 text-left">
        <span className="font-medium text-foreground">{q}</span>
        <ChevronDown className={`h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'mt-4 max-h-96' : 'max-h-0'}`}>
        <p className="text-sm leading-relaxed text-muted-foreground">{a}</p>
      </div>
    </div>
  );
}
