import { Link } from 'react-router-dom';
import { ArrowUp, Github, Send } from 'lucide-react';
import { useLang } from '@/contexts/LangContext';
import { SITE_CONFIG } from '@/config/site';

export default function Footer() {
  const { t } = useLang();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-border/50 px-4 py-8 md:px-8">
      <div className="container-narrow flex flex-col items-center gap-4 text-center">
        {/* Logo */}
        <p className="font-display text-lg font-semibold text-foreground">
          {SITE_CONFIG.name.replace('.top', '')}<span className="text-primary">.top</span>
        </p>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/60">
          {SITE_CONFIG.copyright}
        </p>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/YOUR_USERNAME/YOUR_REPO"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            className="text-muted-foreground transition-opacity hover:opacity-60"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://t.me/massazh_berlin"
            target="_blank"
            rel="noopener"
            aria-label={t('aria.telegramChannel') as string}
            className="text-muted-foreground transition-opacity hover:opacity-60"
          >
            <Send className="h-5 w-5" />
          </a>
        </div>

        {/* Legal links */}
        <div className="flex items-center gap-6">
          <Link to="/impressum" className="text-sm text-muted-foreground transition-colors hover:text-primary">
            {t('footer.impressum')}
          </Link>
          <Link to="/datenschutz" className="text-sm text-muted-foreground transition-colors hover:text-primary">
            {t('footer.datenschutz')}
          </Link>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 rounded-lg border border-border/50 px-4 py-2 text-sm text-muted-foreground transition-all hover:border-primary hover:text-primary"
          aria-label={t('aria.backToTop') as string}
        >
          <ArrowUp className="h-4 w-4" />
          {t('footer.backToTop')}
        </button>
      </div>
    </footer>
  );
}
