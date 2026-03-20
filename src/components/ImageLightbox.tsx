import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLang } from '@/contexts/LangContext';

interface Props {
  images: { src: string; alt: string; caption?: string }[];
  current: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ImageLightbox({ images, current, onClose, onNavigate }: Props) {
  const { t } = useLang();
  const touchRef = useRef<number | null>(null);

  const prev = useCallback(() => {
    onNavigate(current === 0 ? images.length - 1 : current - 1);
  }, [current, images.length, onNavigate]);

  const next = useCallback(() => {
    onNavigate(current === images.length - 1 ? 0 : current + 1);
  }, [current, images.length, onNavigate]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, prev, next]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchRef.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchRef.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) prev(); else next();
    }
    touchRef.current = null;
  };

  const onBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const stopPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    e.stopPropagation();
  };

  const img = images[current];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/95 backdrop-blur-sm pointer-events-auto"
      onClick={onBackdropClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        type="button"
        className="absolute right-4 top-4 z-[50] pointer-events-auto rounded-full bg-secondary p-2 text-foreground transition-opacity hover:opacity-70"
        aria-label={t('aria.close') as string}
        onPointerDown={stopPointerDown}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }}
      >
        <X className="h-6 w-6" />
      </button>

      <div
        className="relative z-[40] flex flex-col items-center pointer-events-auto"
        onPointerDown={stopPointerDown}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={img.src}
          alt={img.alt}
          className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain"
        />
        {img.caption && (
          <p className="mt-3 text-center text-sm text-muted-foreground">{img.caption}</p>
        )}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onPointerDown={stopPointerDown}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 top-1/2 z-[50] pointer-events-auto -translate-y-1/2 cursor-pointer rounded-full bg-secondary p-3 text-foreground opacity-100 transition-all hover:scale-110 hover:opacity-80"
            aria-label={t('aria.prevImage') as string}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onPointerDown={stopPointerDown}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 top-1/2 z-[50] pointer-events-auto -translate-y-1/2 cursor-pointer rounded-full bg-secondary p-3 text-foreground opacity-100 transition-all hover:scale-110 hover:opacity-80"
            aria-label={t('aria.nextImage') as string}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </div>
  );
}
