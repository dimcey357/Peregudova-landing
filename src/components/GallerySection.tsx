import { useState, useCallback } from 'react';
import { useLang } from '@/contexts/LangContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ImageLightbox from '@/components/ImageLightbox';

function BlurImage({ src, alt, className, onClick }: { src: string; alt: string; className?: string; onClick?: () => void }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-muted" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${className} transition-all duration-700 ${loaded ? 'blur-0 opacity-100' : 'blur-md opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onClick={onClick}
      />
    </div>
  );
}

export default function GallerySection() {
  const { t } = useLang();
  const images = t('gallery.images') as { src: string; alt: string; caption: string }[];
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = useCallback(() => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1)), [images.length]);
  const next = useCallback(() => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1)), [images.length]);

  return (
    <section id="gallery" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {t('gallery.sectionTitle')}
        </h2>

        <div className="relative mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-2xl">
            <BlurImage
              src={images[current].src}
              alt={images[current].alt}
              className="aspect-video w-full cursor-pointer object-cover"
              onClick={() => setLightbox(true)}
            />
          </div>
          <p className="mt-3 text-center text-sm text-muted-foreground">{images[current].caption}</p>

          <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground backdrop-blur transition-colors hover:bg-background" aria-label={t('aria.prevImage') as string}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground backdrop-blur transition-colors hover:bg-background" aria-label={t('aria.nextImage') as string}>
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-4 flex justify-center gap-2">
            {images.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`h-2.5 w-2.5 rounded-full transition-colors ${i === current ? 'bg-primary' : 'bg-muted'}`} aria-label={t('aria.imageN', { n: String(i + 1) }) as string} />
            ))}
          </div>
        </div>
      </div>

      {lightbox && (
        <ImageLightbox
          images={images}
          current={current}
          onClose={() => setLightbox(false)}
          onNavigate={setCurrent}
        />
      )}
    </section>
  );
}
