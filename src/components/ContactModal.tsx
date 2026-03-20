import { useLang } from '@/contexts/LangContext';
import { MessageCircle, Phone, Send } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface ContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ContactModal({ open, onOpenChange }: ContactModalProps) {
  const { t } = useLang();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t('services.modalTitle')}</DialogTitle>
          <DialogDescription className="sr-only">
            {t('services.modalTitle')}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 pt-2">
          <a
            href="https://wa.me/4915172811848"
            target="_blank"
            rel="noopener"
            className="flex items-center justify-center gap-3 rounded-lg bg-[hsl(142,70%,35%)] px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" />
            {t('services.modalWhatsApp')}
          </a>
          <a
            href="https://t.me/lenamassazh"
            target="_blank"
            rel="noopener"
            className="flex items-center justify-center gap-3 rounded-lg bg-[hsl(200,80%,45%)] px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <Send className="h-5 w-5" />
            {t('services.modalTelegram')}
          </a>
          <a
            href="tel:+4915172811848"
            className="flex items-center justify-center gap-3 rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Phone className="h-5 w-5" />
            {t('services.modalPhone')}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
