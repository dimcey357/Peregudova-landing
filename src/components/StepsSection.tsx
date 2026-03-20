import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { ClipboardList, CalendarCheck, MessageCircle } from 'lucide-react';
import ContactModal from '@/components/ContactModal';

const stepIcons = [ClipboardList, CalendarCheck, MessageCircle];

export default function StepsSection() {
  const { t } = useLang();
  const steps = t('steps.list') as { title: string; description: string }[];
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('steps.sectionTitle')}
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <div key={i} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <div className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">
                  {i + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                {i < steps.length - 1 && (
                  <div className="absolute right-0 top-8 hidden h-px w-full translate-x-1/2 bg-border/50 md:block" style={{ width: '100%' }} />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button onClick={() => setModalOpen(true)} className="btn-primary">
            <MessageCircle className="h-5 w-5" />
            {t('steps.cta')}
          </button>
        </div>
      </div>

      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
}
