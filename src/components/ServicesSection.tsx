import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { Clock, MessageCircle } from 'lucide-react';
import ContactModal from '@/components/ContactModal';

export default function ServicesSection() {
  const { t } = useLang();
  const services = t('services.list') as { name: string; description: string; duration: string; price: string }[];
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('services.sectionTitle')}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <div key={i} className="card-glass flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{s.name}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
              <div>
                <div className="mb-4 flex items-center justify-between border-t border-border/50 pt-4">
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" /> {s.duration}
                  </span>
                  <span className="text-xl font-bold text-primary">{s.price}</span>
                </div>
                <button
                  onClick={() => setModalOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-primary/40 py-2.5 text-sm font-medium text-primary transition-all hover:border-primary hover:bg-primary/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('services.cta')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-lg font-medium text-primary">
          {t('services.accent')}
        </p>
      </div>

      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
}
