import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Impressum() {
  return (
    <div className="min-h-screen px-4 py-20 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Zurück zur Startseite
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-foreground md:text-4xl">Impressum</h1>

        <div className="space-y-6 text-secondary-foreground">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-foreground">Angaben gemäß § 5 TMG</h2>
            <p>Olena Peregudova</p>
            <p>Ahrenshooper Str. 29</p>
            <p>13051 Berlin</p>
            <p>Deutschland</p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-foreground">Kontakt</h2>
            <p>Telefon: +49 151 72811848</p>
            <p>E-Mail: eperegudova@gmail.com</p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-foreground">Berufsbezeichnung</h2>
            <p>Massagetherapeutin</p>
            <p>Verliehen in: Deutschland</p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-foreground">Umsatzsteuer-Identifikationsnummer</h2>
            <p>Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).</p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-foreground">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p>Olena Peregudova</p>
            <p>Ahrenshooper Str. 29</p>
            <p>13051 Berlin</p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-foreground">Streitschlichtung</h2>
            <p>Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener" className="text-primary underline">https://ec.europa.eu/consumers/odr</a>.</p>
            <p className="mt-2">Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
