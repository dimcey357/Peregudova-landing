import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { Phone, MessageCircle, Send, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import ContactModal from '@/components/ContactModal';

export default function ContactsSection() {
  const { t } = useLang();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="contacts" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('contacts.sectionTitle')}
        </h2>

        <div className="grid grid-cols-1 gap-6 justify-items-center md:grid-cols-2 lg:grid-cols-3">
          <div className="card-glass flex w-full max-w-sm flex-col gap-5 lg:max-w-none">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.phone')}</p>
                <a href="tel:+4915172811848" className="font-medium text-foreground hover:text-primary">+49 1517 281 18 48</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.whatsapp')}</p>
                <a href="https://wa.me/4915172811848" target="_blank" rel="noopener" className="font-medium text-foreground hover:text-primary">WhatsApp Chat</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Send className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.telegram')}</p>
                <a href="https://t.me/lenamassazh" target="_blank" rel="noopener" className="font-medium text-foreground hover:text-primary">@lenamassazh</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.email')}</p>
                <a href="mailto:eperegudova@gmail.com" className="font-medium text-foreground hover:text-primary">eperegudova@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="card-glass flex w-full max-w-sm flex-col gap-5 lg:max-w-none">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.addressLabel1')}</p>
                <p className="font-medium text-foreground">{t('contacts.address1')}</p>
                <a
                  href="https://maps.google.com/?q=LEGAL_ADDRESS_PLACEHOLDER"
                  target="_blank"
                  rel="noopener"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <ExternalLink className="h-3 w-3" />
                  {t('contacts.showOnMap')}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.addressLabel2')}</p>
                <p className="font-medium text-foreground">{t('contacts.address2')}</p>
                <p className="text-xs text-muted-foreground">{t('contacts.address2Note')}</p>
                <a
                  href="https://maps.google.com/?q=SALON_ADDRESS_PLACEHOLDER"
                  target="_blank"
                  rel="noopener"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <ExternalLink className="h-3 w-3" />
                  {t('contacts.showOnMap')}
                </a>
              </div>
            </div>
          </div>

          <div className="card-glass flex w-full max-w-sm flex-col gap-5 md:col-span-2 md:mx-auto lg:col-span-1 lg:max-w-none">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{t('contacts.schedule')}</p>
                <p className="font-medium text-foreground">{t('contacts.scheduleValue')}</p>
              </div>
            </div>
            <div className="mt-auto">
              <button
                onClick={() => setModalOpen(true)}
                className="btn-primary w-full justify-center text-sm md:w-auto md:mx-auto md:px-12"
              >
                <MessageCircle className="h-4 w-4" />
                {t('contacts.contactBtn')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
}
