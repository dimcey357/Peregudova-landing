import { useLang } from '@/contexts/LangContext';
import { Shield, Award, Heart, Leaf, Users, Sparkles } from 'lucide-react';

const icons = [Shield, Award, Heart, Leaf, Users, Sparkles];

export default function BenefitsSection() {
  const { t } = useLang();
  const benefits = t('benefits.list') as { title: string; description: string }[];

  return (
    <section id="benefits" className="section-padding">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('benefits.sectionTitle')}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={i} className="card-glass group transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{b.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{b.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
