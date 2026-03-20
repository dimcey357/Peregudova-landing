import { lazy, Suspense, useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { Button } from '@/components/ui/button';
import { GraduationCap, Award } from 'lucide-react';

const EducationModal = lazy(() => import('@/components/EducationModal'));
const DiplomaGalleryModal = lazy(() => import('@/components/DiplomaGalleryModal'));

export default function AboutSection() {
  const { t } = useLang();
  const [eduOpen, setEduOpen] = useState(false);
  const [diplOpen, setDiplOpen] = useState(false);

  return (
    <section id="about" className="section-padding">
      <div className="container-narrow">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-12">
          <div className="flex-shrink-0">
            <img
              src="/images/about-photo.png"
              alt={t('about.photoAlt') as string}
              className="max-h-96 w-auto object-contain"
              loading="lazy"
            />
          </div>
          <div className="flex-1">
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              {t('about.sectionTitle')}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {t('about.text')}
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {t('about.educationIntro')}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setEduOpen(true)}>
                <GraduationCap className="h-5 w-5" />
                {t('about.education')}
              </Button>
              <Button variant="outline" onClick={() => setDiplOpen(true)}>
                <Award className="h-5 w-5" />
                {t('about.diplomas')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Suspense fallback={null}>
        {eduOpen && <EducationModal open={eduOpen} onOpenChange={setEduOpen} />}
        {diplOpen && <DiplomaGalleryModal open={diplOpen} onOpenChange={setDiplOpen} />}
      </Suspense>
    </section>
  );
}
