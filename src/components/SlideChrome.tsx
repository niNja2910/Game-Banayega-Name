import React from 'react';

interface SlideTopBarProps {
  slideTag: string;
  rightSlot?: React.ReactNode;
}

export const SlideTopBar: React.FC<SlideTopBarProps> = ({ slideTag, rightSlot }) => {
  return (
    <div className="relative z-10 flex flex-wrap justify-between items-center gap-3 px-6 md:px-[56px] pt-6 md:pt-[30px]">
      <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D9B56D]">
        <span className="w-6 h-px bg-[#D9B56D] shrink-0" aria-hidden="true" />
        <span>{slideTag}</span>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};

interface SlideFooterProps {
  leftContent: React.ReactNode;
  onOpenNotes: () => void;
}

export const SlideFooter: React.FC<SlideFooterProps> = ({ leftContent, onOpenNotes }) => {
  return (
    <div className="relative lg:absolute lg:bottom-[24px] lg:left-[56px] lg:right-[56px] z-10 flex flex-wrap justify-between items-center gap-4 px-6 pb-6 lg:p-0 mt-6 lg:mt-0">
      <div className="max-w-[900px]">{leftContent}</div>
      <button
        type="button"
        onClick={onOpenNotes}
        className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#D9B56D] bg-[#101B30]/75 border border-[#D9B56D]/35 px-4 py-2 rounded-full backdrop-blur-md hover:bg-[#D9B56D]/18 hover:border-[#D9B56D] transition-all cursor-pointer whitespace-nowrap shrink-0"
      >
        Presenter Script &amp; Notes
      </button>
    </div>
  );
};
