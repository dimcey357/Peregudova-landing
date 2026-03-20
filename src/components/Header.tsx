import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { useLang } from '@/contexts/LangContext';
import { supportedLangs, langLabels, getLocalizedPath } from '@/i18n';
import { setPreferredLang } from '@/App';

const navItems = ['about', 'services', 'benefits', 'testimonials', 'gallery', 'faq', 'contacts'] as const;

export default function Header() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const switchLang = (newLang: typeof supportedLangs[number]) => {
    setLangOpen(false);
    setPreferredLang(newLang);
    navigate(getLocalizedPath(newLang));
  };

  const otherLangs = supportedLangs.filter((l) => l !== lang);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <nav className="container-narrow flex items-center justify-between px-4 py-4 md:px-8">
        <Link to={getLocalizedPath(lang)} className="font-display text-xl font-semibold text-foreground">
          Peregudova<span className="text-primary">.top</span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((id) => (
            <button key={id} onClick={() => scrollTo(id)} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {t(`nav.${id}`)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 rounded-lg border border-border/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
              aria-label={t('aria.switchLang') as string}
            >
              {langLabels[lang]}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 min-w-[80px] overflow-hidden rounded-lg border border-border/50 bg-background/95 shadow-lg backdrop-blur-md">
                {otherLangs.map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLang(l)}
                    className="flex w-full items-center px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {langLabels[l]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="tel:+4915172811848" className="hidden items-center gap-2 rounded-lg border border-primary/40 px-4 py-2 text-sm font-medium text-primary transition-all hover:border-primary hover:bg-primary/10 md:flex" aria-label={t('contacts.phone') as string}>
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">+49 1517 281 18 48</span>
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-foreground transition-colors hover:bg-secondary lg:hidden"
            aria-label={open ? (t('aria.closeMenu') as string) : (t('aria.openMenu') as string)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border/50 bg-background/98 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navItems.map((id) => (
              <button key={id} onClick={() => scrollTo(id)} className="rounded-lg px-4 py-3 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                {t(`nav.${id}`)}
              </button>
            ))}
            <a href="https://wa.me/4915172811848" target="_blank" rel="noopener" className="btn-primary mt-2 text-center text-sm">
              {t('nav.booking')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
