import { useLang } from '@/contexts/LangContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { GraduationCap } from 'lucide-react';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EducationModal({ open, onOpenChange }: Props) {
  const { t } = useLang();
  const list = t('about.educationList') as { year: string; name: string }[];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <GraduationCap className="h-6 w-6 text-primary" />
            {t('about.education')}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-3">
          {list.map((item, i) => (
            <div key={i} className="flex gap-4 rounded-lg border border-border/50 bg-muted/30 p-4">
              <span className="flex-shrink-0 text-lg font-bold text-primary">{item.year}</span>
              <p className="text-sm text-foreground">{item.name}</p>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
