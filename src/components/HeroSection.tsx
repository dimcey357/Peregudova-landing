import { useLang } from '@/contexts/LangContext';
import { MessageCircle, Send } from 'lucide-react';

export default function HeroSection() {
  const { t } = useLang();

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-20" style={{ background: 'var(--gradient-dark)' }}>
      <div className="container-narrow flex min-h-[calc(100vh-5rem)] flex-col items-center gap-8 px-4 py-12 lg:flex-row lg:gap-16 lg:px-8">
        {/* Image — on top for mobile/tablet, right side on desktop */}
        <div className="relative w-full max-w-xs flex-shrink-0 mx-auto md:max-w-sm lg:order-2 lg:mx-0 lg:w-96 lg:max-w-none">
          <div className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl" style={{ background: 'var(--gradient-warm)' }} />
          <img
            src="/images/hero-portrait.webp"
            alt={t('hero.portraitAlt') as string}
            className="relative w-full rounded-2xl object-cover shadow-2xl"
            width={400}
            height={500}
          />
        </div>

        {/* Text content */}
        <div className="flex-1 animate-fade-up text-center lg:order-1 lg:text-left">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            {t('hero.subtitle')}
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
            {t('hero.title')}{' '}
            <span className="text-gradient">{t('hero.titleAccent')}</span>
          </h1>
          <p className="mb-8 mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href="https://wa.me/4915172811848" target="_blank" rel="noopener" className="btn-primary">
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>
            <a href="https://t.me/lenamassazh" target="_blank" rel="noopener" className="btn-outline">
              <Send className="h-5 w-5" />
              Telegram
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 lg:justify-start">
            <div>
              <p className="text-2xl font-bold text-primary">10+</p>
              <p className="text-xs text-muted-foreground">{t('hero.experience')}</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-2xl font-bold text-primary">2300+</p>
              <p className="text-xs text-muted-foreground">{t('hero.clients')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
