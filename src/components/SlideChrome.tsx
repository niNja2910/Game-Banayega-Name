import React from 'react';

interface SlideTopBarProps {
  slideTag: string;
  rightSlot?: React.ReactNode;
}

export const SlideTopBar: React.FC<SlideTopBarProps> = ({ slideTag, rightSlot }) => {
  return (
    <div className="relative z-10 shrink-0 flex flex-wrap justify-between items-center gap-3 px-6 sm:px-[56px] pt-5 sm:pt-[26px]">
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
}

export const SlideFooter: React.FC<SlideFooterProps> = ({ leftContent }) => {
  return (
    <div className="relative z-10 shrink-0 flex flex-wrap justify-between items-center gap-4 px-6 sm:px-[56px] pb-5 sm:pb-[22px] pt-3">
      <div className="max-w-[960px]">{leftContent}</div>
    </div>
  );
};
