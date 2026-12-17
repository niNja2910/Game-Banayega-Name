import React, { useEffect } from 'react';
import { PresenterNotes } from '../data/slidesData';

interface NotesDrawerProps {
  open: boolean;
  onClose: () => void;
  notes: PresenterNotes;
  slideTitle: string;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({
  open,
  onClose,
  notes,
  slideTitle,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Presenter script and notes for ${slideTitle}`}
      className="fixed inset-0 lg:absolute lg:inset-0 z-50 flex flex-col justify-start lg:justify-center gap-6 px-6 py-14 sm:px-10 md:px-[72px] md:py-[56px] bg-[#080A0F]/95 backdrop-blur-xl animate-slide-reveal overflow-y-auto"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-6 right-6 md:top-8 md:right-12 px-4 py-2 rounded-full border border-[#F3EFE7]/25 text-[#F3EFE7] font-mono-tech text-[11px] tracking-wider uppercase hover:border-[#D9B56D] hover:text-[#D9B56D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        Close [ESC]
      </button>

      <div>
        <div className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#D9B56D] mb-2">
          {notes.scriptLabel}
        </div>
        <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#F3EFE7] max-w-[920px]">
          {notes.script}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-[960px] mt-1">
        <div className="px-6 py-5 rounded-[12px] bg-[#101B30]/60 border border-[#D9B56D]/20">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#D9B56D] mb-1.5">
            {notes.objectiveLabel}
          </div>
          <p className="text-[14px] leading-[1.55] text-[#A9B0BC]">{notes.objective}</p>
        </div>
        <div className="px-6 py-5 rounded-[12px] bg-[#101B30]/60 border border-[#D9B56D]/20">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#D9B56D] mb-1.5">
            {notes.reactionLabel}
          </div>
          <p className="text-[14px] leading-[1.55] text-[#A9B0BC]">{notes.reaction}</p>
        </div>
      </div>
    </div>
  );
};
