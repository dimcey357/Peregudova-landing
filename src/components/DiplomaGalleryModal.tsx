import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import ImageLightbox from '@/components/ImageLightbox';

interface DiplomaItem {
  src: string;
  alt: string;
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DiplomaImage({ src, alt, onClick }: DiplomaItem & { onClick: () => void }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative cursor-pointer overflow-hidden rounded-lg" onClick={onClick}>
      {!loaded && (
        <div className="aspect-[3/4] w-full animate-pulse rounded-lg bg-muted" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full rounded-lg transition-opacity duration-500 ${loaded ? 'opacity-100' : 'absolute inset-0 opacity-0'}`}
      />
    </div>
  );
}

const PAGE_SIZE = 2;

export default function DiplomaGalleryModal({ open, onOpenChange }: Props) {
  const { t } = useLang();
  const about = t('about') as { diplomasGallery?: { images?: DiplomaItem[]; sectionTitle?: string; }; [key: string]: unknown; };
  const diplomas = (about?.diplomasGallery?.images ?? []) as DiplomaItem[];
  const diplomasTitle = about?.diplomasGallery?.sectionTitle ?? '';

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(diplomas.length / PAGE_SIZE);
  const pageDiplomas = diplomas.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const toGlobalIndex = (localIndex: number) => page * PAGE_SIZE + localIndex;

  return (
    <>
      <Dialog open={open} onOpenChange={(val) => { onOpenChange(val); setPage(0); }}>
        <DialogContent
          className={`max-h-[85vh] overflow-y-auto sm:max-w-3xl ${lightboxIndex !== null ? 'hidden' : ''}`}
        >
          
<DialogHeader>
  <DialogTitle className="flex items-center gap-2 text-xl">
    <Award className="h-6 w-6 text-primary" />
    {diplomasTitle}
  </DialogTitle>
  <DialogDescription className="sr-only">
    {diplomasTitle}
  </DialogDescription>
</DialogHeader>

          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {pageDiplomas.map((d, i) => (
              <DiplomaImage
                key={d.src}
                src={d.src}
                alt={d.alt}
                onClick={() => setLightboxIndex(toGlobalIndex(i))}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="flex items-center rounded-md p-2 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-30"
              aria-label={t('aria.prevImage') as string}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <span className="text-sm text-muted-foreground">
              {page + 1} / {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="flex items-center rounded-md p-2 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-30"
              aria-label={t('aria.nextImage') as string}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </DialogContent>
      </Dialog>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={diplomas}
          current={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
