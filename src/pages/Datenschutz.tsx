import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Datenschutz() {
  return (
    <div className="min-h-screen px-4 py-20 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Zurück zur Startseite
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-foreground md:text-4xl">Datenschutzerklärung</h1>

        <div className="space-y-8 text-secondary-foreground">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">1. Datenschutz auf einen Blick</h2>
            <h3 className="mb-2 font-semibold text-foreground">Allgemeine Hinweise</h3>
            <p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">2. Verantwortliche Stelle</h2>
            <p>Olena Peregudova</p>
            <p>Ahrenshooper Str. 29, 13051 Berlin</p>
            <p>Telefon: +49 151 72811848</p>
            <p>E-Mail: eperegudova@gmail.com</p>
            <p className="mt-2">Verantwortliche Stelle ist die natürliche Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">3. Server-Log-Dateien</h2>
            <p>Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p className="mt-2">Die Speicherung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der technischen Bereitstellung und Sicherheit der Website). Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Daten werden nach spätestens 7 Tagen gelöscht.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">4. Ihre Rechte als betroffene Person</h2>
            <p>Sie haben jederzeit das Recht:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Auskunft über Ihre gespeicherten personenbezogenen Daten zu erhalten (Art. 15 DSGVO)</li>
              <li>Die Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)</li>
              <li>Die Löschung Ihrer Daten zu verlangen (Art. 17 DSGVO)</li>
              <li>Die Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO)</li>
              <li>Der Verarbeitung zu widersprechen (Art. 21 DSGVO)</li>
              <li>Datenübertragbarkeit zu verlangen (Art. 20 DSGVO)</li>
              <li>Sich bei einer Aufsichtsbehörde zu beschweren (Art. 77 DSGVO) – zuständig ist die Aufsichtsbehörde Ihres gewöhnlichen Aufenthaltsorts oder unseres Unternehmenssitzes.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">5. Kontaktaufnahme</h2>
            <p>Wenn Sie per Telefon oder E-Mail Kontakt mit uns aufnehmen, werden Ihre Angaben zur Bearbeitung Ihrer Anfrage gespeichert. Eine Weitergabe der Daten an Dritte findet nicht statt. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung oder -erfüllung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Bearbeitung Ihrer Anfrage).</p>

            <h3 className="mt-4 mb-2 font-semibold text-foreground">Kontaktaufnahme über WhatsApp</h3>
            <p>Auf Ihren Wunsch hin bieten wir die Möglichkeit, über WhatsApp (Meta Platforms Ireland Ltd., 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland) mit uns in Kontakt zu treten. Bitte nutzen Sie diese Möglichkeit nur, wenn Sie selbst über einen WhatsApp-Account verfügen und mit der Verarbeitung Ihrer Daten durch Meta einverstanden sind.</p>
            <p className="mt-2">Bei der Nutzung von WhatsApp werden Daten (insbesondere Ihre Telefonnummer, Nachrichteninhalte sowie ggf. Metadaten) an Meta Platforms Inc. in den USA übertragen. Meta ist Teilnehmer des EU-U.S. Data Privacy Frameworks, wodurch ein angemessenes Datenschutzniveau für den Drittlandtransfer gewährleistet wird.</p>
            <p className="mt-2">Die Verarbeitung Ihrer durch uns erhobenen Daten (Kommunikationsinhalt, Telefonnummer) erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) bzw. Art. 6 Abs. 1 lit. a DSGVO (Ihre Einwilligung durch aktive Kontaktaufnahme über diesen Kanal). Die Datenschutzerklärung von Meta finden Sie unter: <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noopener" className="text-primary hover:underline">https://www.whatsapp.com/legal/privacy-policy-eea</a></p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">6. Google Fonts</h2>
            <p>Diese Seite nutzt Google Fonts zur einheitlichen Darstellung von Schriftarten. Die Schriftdateien sind lokal auf unserem Server gespeichert und werden direkt von dort geladen. Es wird keine Verbindung zu Servern von Google hergestellt, und es werden keine Daten an Google übertragen.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
