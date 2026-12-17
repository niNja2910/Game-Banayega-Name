import React, { useState } from 'react';
import {
  LEAGUES,
  LEAGUE_SCORECARD_ROWS,
  LeagueData,
  SLIDES_META,
} from '../../data/slidesData';
import { NotesDrawer } from '../NotesDrawer';
import { SlideBackdrop } from '../SlideBackdrop';
import { SlideFooter, SlideTopBar } from '../SlideChrome';

export const Slide03: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const [activeLeague, setActiveLeague] = useState<LeagueData['key'] | null>(null);
  const meta = SLIDES_META[2];

  return (
    <div
      className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden text-[#F3EFE7]"
      style={{
        background: 'radial-gradient(circle at 75% 20%, #101B30 0%, #080A0F 65%)',
      }}
    >
      <div className="relative z-10 px-6 md:px-[56px] pt-6 md:pt-[30px] pb-2 lg:pb-6 lg:h-full">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D9B56D]">
            <span className="w-6 h-px bg-[#D9B56D]" aria-hidden="true" />
            <span>{meta.tag}</span>
          </div>
          <div className="font-display italic text-[17px] md:text-[18px] text-[#D9B56D]">
            &ldquo;We evaluated the ecosystem before evaluating the investment.&rdquo;
          </div>
        </div>

        <h2 className="font-display text-[32px] md:text-[40px] font-semibold leading-[1.08] text-[#F3EFE7] mb-5 animate-fade-up">
          Not every sporting opportunity is an investable opportunity.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-7 items-stretch">
          <div className="flex flex-col gap-3.5 justify-between">
            {LEAGUES.map((lg, idx) => {
              const isSelected = activeLeague === lg.key;
              const baseCardStyle =
                lg.tier === 'leader'
                  ? 'border-[#D9B56D]/55 shadow-[0_12px_32px_rgba(217,181,109,0.12)]'
                  : lg.tier === 'challenger'
                    ? 'border-[#287BFF]/55'
                    : 'bg-[#101B30]/55 border-[#F3EFE7]/10';

              const bgStyle: React.CSSProperties | undefined =
                lg.tier === 'leader'
                  ? {
                      background:
                        'linear-gradient(135deg, rgba(217,181,109,0.16) 0%, rgba(16,27,48,0.85) 100%)',
                    }
                  : lg.tier === 'challenger'
                    ? {
                        background:
                          'linear-gradient(135deg, rgba(40,123,255,0.18) 0%, rgba(16,27,48,0.8) 100%)',
                      }
                    : undefined;

              return (
                <button
                  key={lg.key}
                  type="button"
                  onClick={() =>
                    setActiveLeague(isSelected ? null : lg.key)
                  }
                  style={{ ...bgStyle, animationDelay: `${80 + idx * 70}ms` }}
                  className={`text-left px-[22px] py-[18px] rounded-[14px] border backdrop-blur-lg transition-all cursor-pointer animate-fade-up ${baseCardStyle} ${
                    isSelected ? 'ring-1 ring-[#D9B56D] scale-[1.01]' : 'hover:border-[#D9B56D]/45'
                  }`}
                >
                  <div className="flex justify-between items-baseline mb-2.5">
                    <div className="text-[18px] font-bold tracking-[0.04em] flex items-center gap-2.5">
                      <span>{lg.name}</span>
                      {lg.badge && (
                        <span
                          className={`font-mono-tech text-[9px] tracking-[0.14em] uppercase px-2 py-[3px] rounded-full border ${
                            lg.badgeTone === 'gold'
                              ? 'bg-[#D9B56D]/20 text-[#D9B56D] border-[#D9B56D]/40'
                              : 'bg-[#287BFF]/20 text-[#7EB3FF] border-[#287BFF]/45'
                          }`}
                        >
                          {lg.badge}
                        </span>
                      )}
                    </div>
                    <div
                      className={`font-mono-tech text-[26px] font-semibold ${
                        lg.tier === 'leader'
                          ? 'text-[#D9B56D]'
                          : lg.tier === 'challenger'
                            ? 'text-[#7EB3FF]'
                            : 'text-[#F3EFE7]'
                      }`}
                    >
                      {lg.score}
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#F3EFE7]/8 overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full animate-bar-fill"
                      style={{
                        width: `${lg.percent}%`,
                        animationDelay: `${200 + idx * 100}ms`,
                        background:
                          lg.tier === 'leader'
                            ? 'linear-gradient(90deg, #B88E3D, #D9B56D)'
                            : lg.tier === 'challenger'
                              ? 'linear-gradient(90deg, #1E5BC6, #287BFF)'
                              : 'rgba(169, 176, 188, 0.45)',
                      }}
                    />
                  </div>
                  <div className="text-[12px] text-[#A9B0BC]">{lg.note}</div>
                </button>
              );
            })}
          </div>

          <div
            className="px-[26px] py-[22px] rounded-[16px] bg-[#101B30]/52 border border-[#D9B56D]/22 backdrop-blur-lg animate-fade-up overflow-x-auto"
            style={{ animationDelay: '220ms' }}
          >
            <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#D9B56D] mb-3.5 flex justify-between gap-4">
              <span>Weighted League Scorecard (Scale / 10)</span>
              <span>4 Leagues · 7 Criteria</span>
            </div>

            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A9B0BC] text-left py-2.5 px-3 border-b border-[#F3EFE7]/14">
                    Evaluation Criteria
                  </th>
                  {(['IPL', 'WPL', 'PKL', 'ISL'] as const).map((col) => (
                    <th
                      key={col}
                      onClick={() =>
                        setActiveLeague(activeLeague === col ? null : col)
                      }
                      className={`font-mono-tech text-[11px] tracking-[0.14em] uppercase text-right py-2.5 px-3 border-b border-[#F3EFE7]/14 cursor-pointer transition-colors ${
                        col === 'IPL'
                          ? 'text-[#D9B56D]'
                          : col === 'WPL'
                            ? 'text-[#7EB3FF]'
                            : 'text-[#A9B0BC]'
                      } ${activeLeague === col ? 'underline underline-offset-4' : ''}`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEAGUE_SCORECARD_ROWS.map((row) => (
                  <tr key={row.criteria}>
                    <td className="py-[11px] px-3 text-[14px] border-b border-[#F3EFE7]/6 text-left font-sans-body text-[#F3EFE7] font-medium">
                      {row.criteria}
                    </td>
                    {(['IPL', 'WPL', 'PKL', 'ISL'] as const).map((col) => {
                      const isColActive = activeLeague === col;
                      const defaultColClass =
                        col === 'IPL'
                          ? 'text-[#F3EFE7] font-semibold bg-[#D9B56D]/5'
                          : col === 'WPL'
                            ? 'text-[#A9CBFF] bg-[#287BFF]/5'
                            : 'text-[#A9B0BC]';
                      return (
                        <td
                          key={col}
                          className={`py-[11px] px-3 text-[14px] border-b border-[#F3EFE7]/6 text-right font-mono-tech transition-colors ${defaultColClass} ${
                            isColActive ? 'bg-[#D9B56D]/15 text-[#F3EFE7] font-semibold' : ''
                          }`}
                        >
                          {row[col]}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr>
                  <td className="border-t border-[#D9B56D]/40 pt-3.5 pb-1 px-3 text-[17px] font-bold text-[#F3EFE7] text-left">
                    Weighted Score
                  </td>
                  <td className="border-t border-[#D9B56D]/40 pt-3.5 pb-1 px-3 text-[17px] font-bold font-mono-tech text-right text-[#D9B56D] bg-[#D9B56D]/5">
                    6.95
                  </td>
                  <td className="border-t border-[#D9B56D]/40 pt-3.5 pb-1 px-3 text-[17px] font-bold font-mono-tech text-right text-[#7EB3FF] bg-[#287BFF]/5">
                    4.75
                  </td>
                  <td className="border-t border-[#D9B56D]/40 pt-3.5 pb-1 px-3 text-[17px] font-bold font-mono-tech text-right text-[#F3EFE7]">
                    4.00
                  </td>
                  <td className="border-t border-[#D9B56D]/40 pt-3.5 pb-1 px-3 text-[17px] font-bold font-mono-tech text-right text-[#F3EFE7]">
                    3.80
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Source: Group 7 Weighted League Evaluation Matrix (Research Report)
          </div>
        }
        onOpenNotes={() => setNotesOpen(true)}
      />

      <NotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        notes={meta.notes}
        slideTitle={meta.title}
      />
    </div>
  );
};

export const Slide04: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const [ticketTier, setTicketTier] = useState<'5m' | '8.9m' | '15m'>('5m');
  const meta = SLIDES_META[3];

  const ownershipByTier = {
    '5m': {
      title: 'What USD 5 Million Purchases (Calculated Ownership)',
      rcb: '0.28%',
      rr: '0.30%',
      lsg: '0.25–0.33%',
    },
    '8.9m': {
      title: 'What USD 8.9 Million Purchases (0.5% RCB Threshold)',
      rcb: '0.50%',
      rr: '0.54%',
      lsg: '0.45–0.59%',
    },
    '15m': {
      title: 'What USD 15 Million Purchases (3× Mandate Size)',
      rcb: '0.84%',
      rr: '0.91%',
      lsg: '0.75–1.00%',
    },
  }[ticketTier];

  return (
    <div className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="hero"
      />

      <SlideTopBar
        slideTag={meta.tag}
        rightSlot={
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#D9B56D] px-3.5 py-1.5 rounded-full bg-[#101B30]/70 border border-[#D9B56D]/35">
            CAPITAL SCALE VS. ASSET SCALE
          </div>
        }
      />

      <div className="relative z-10 px-6 md:px-[56px] pt-6 max-w-[650px]">
        <h2 className="font-display text-[34px] md:text-[42px] font-semibold leading-[1.08] text-[#F3EFE7] mb-6 animate-fade-up">
          The biggest opportunity is not necessarily the easiest one to enter.
        </h2>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5 animate-fade-up"
          style={{ animationDelay: '100ms' }}
        >
          <div className="px-5 py-[18px] rounded-[12px] bg-[#101B30]/72 border border-[#D9B56D]/28 backdrop-blur-md">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#A9B0BC] uppercase mb-1.5">
              RCB · Reported 2026 Valuation
            </div>
            <div className="font-mono-tech text-[30px] font-semibold text-[#D9B56D]">
              USD 1.78 Bn
            </div>
            <div className="text-[11px] text-[#A9B0BC] mt-1">
              Reported 2026 transaction benchmark
            </div>
          </div>

          <div className="px-5 py-[18px] rounded-[12px] bg-[#101B30]/72 border border-[#D9B56D]/28 backdrop-blur-md">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#A9B0BC] uppercase mb-1.5">
              Rajasthan Royals · Reported 2026
            </div>
            <div className="font-mono-tech text-[30px] font-semibold text-[#D9B56D]">
              USD 1.65 Bn
            </div>
            <div className="text-[11px] text-[#A9B0BC] mt-1">
              Reported 2026 transaction benchmark
            </div>
          </div>
        </div>

        <div
          className="px-[22px] py-[18px] rounded-[14px] bg-[#080A0F]/80 border border-[#F3EFE7]/14 backdrop-blur-lg mb-5 animate-fade-up"
          style={{ animationDelay: '190ms' }}
        >
          <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
            <div className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#287BFF]">
              {ownershipByTier.title}
            </div>
            <div className="inline-flex items-center gap-1 bg-[#101B30]/80 p-0.5 rounded-lg border border-[#F3EFE7]/10">
              {(
                [
                  { id: '5m', label: '$5M' },
                  { id: '8.9m', label: '$8.9M' },
                  { id: '15m', label: '$15M' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTicketTier(t.id)}
                  className={`font-mono-tech text-[10px] px-2 py-0.5 rounded transition-colors cursor-pointer ${
                    ticketTier === t.id
                      ? 'bg-[#D9B56D] text-[#080A0F] font-semibold'
                      : 'text-[#A9B0BC] hover:text-[#F3EFE7]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A9B0BC] pb-2 border-b border-[#F3EFE7]/12">
                  Franchise
                </th>
                <th className="text-right font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A9B0BC] pb-2 border-b border-[#F3EFE7]/12">
                  Approximate Ownership
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2.5 text-[14px] border-b border-[#F3EFE7]/6">
                  Royal Challengers Bengaluru (RCB)
                </td>
                <td className="py-2.5 text-right font-mono-tech font-semibold text-[#F3EFE7] text-[16px] border-b border-[#F3EFE7]/6">
                  {ownershipByTier.rcb}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 text-[14px] border-b border-[#F3EFE7]/6">
                  Rajasthan Royals (RR)
                </td>
                <td className="py-2.5 text-right font-mono-tech font-semibold text-[#F3EFE7] text-[16px] border-b border-[#F3EFE7]/6">
                  {ownershipByTier.rr}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 text-[14px]">Lucknow Super Giants (LSG)</td>
                <td className="py-2.5 text-right font-mono-tech font-semibold text-[#F3EFE7] text-[16px]">
                  {ownershipByTier.lsg}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          className="px-5 py-4 rounded-[12px] border-l-[3px] border-[#D9B56D] text-[15px] leading-[1.45] text-[#F3EFE7] animate-fade-up"
          style={{
            background:
              'linear-gradient(90deg, rgba(217,181,109,0.18), rgba(16,27,48,0.7))',
            animationDelay: '280ms',
          }}
        >
          Even a{' '}
          <strong className="text-[#D9B56D] font-mono-tech text-[17px]">
            0.5%
          </strong>{' '}
          stake in RCB requires approximately{' '}
          <strong className="text-[#D9B56D] font-mono-tech text-[17px]">
            USD 8.9 Million
          </strong>{' '}
          — nearly double your total mandate.
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Source: Reported 2026 Transaction Valuations &amp; Calculated Ownership
            (Research Report)
          </div>
        }
        onOpenNotes={() => setNotesOpen(true)}
      />

      <NotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        notes={meta.notes}
        slideTitle={meta.title}
      />
    </div>
  );
};

export const Slide05: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const meta = SLIDES_META[4];

  const wplMetrics = [
    {
      val: '₹951 Cr',
      lbl: 'WPL Media Rights',
      sub: '2023–2027 CYCLE',
      blue: false,
    },
    {
      val: '₹7.09 Cr',
      lbl: 'Media Rights / Match',
      sub: 'REPORTED BENCHMARK',
      blue: false,
    },
    {
      val: '34.5 Bn',
      lbl: '2026 Viewership',
      sub: 'MINUTES WATCHED',
      blue: true,
    },
    {
      val: '+11%',
      lbl: 'Viewership Growth',
      sub: 'YEAR-OVER-YEAR',
      blue: true,
    },
    {
      val: '~₹120 Cr',
      lbl: 'Est. Sponsorship',
      sub: 'ANNUAL POOL',
      blue: false,
    },
    {
      val: '5 Teams',
      lbl: 'Break-Even Proximity',
      sub: 'FIVE FRANCHISES NEAR',
      blue: false,
    },
  ];

  return (
    <div className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="vertical"
      />

      <SlideTopBar
        slideTag={meta.tag}
        rightSlot={
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7EB3FF] px-3.5 py-1.5 rounded-full bg-[#287BFF]/16 border border-[#287BFF]/45">
            HIGH GROWTH · GATEWAY CLOSED
          </div>
        }
      />

      <div className="relative z-10 px-6 md:px-[56px] pt-[18px] max-w-[960px]">
        <h2 className="font-display text-[32px] md:text-[40px] font-semibold leading-[1.08] text-[#F3EFE7] mb-[22px] animate-fade-up">
          A growing audience. An emerging market. An investment door that remains
          closed.
        </h2>
      </div>

      <div className="relative z-10 px-6 md:px-[56px] grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-7 items-stretch">
        <div
          className="px-6 py-[22px] rounded-[16px] bg-[#101B30]/72 border border-[#D9B56D]/32 backdrop-blur-lg animate-fade-up"
          style={{ animationDelay: '90ms' }}
        >
          <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#D9B56D] mb-4 flex justify-between">
            <span>Traction &amp; Commercial Momentum</span>
            <span>WPL 2023–2026</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {wplMetrics.map((m) => (
              <div
                key={m.lbl}
                className="px-4 py-3.5 rounded-[10px] bg-[#080A0F]/65 border border-[#F3EFE7]/10 hover:border-[#D9B56D]/35 transition-colors"
              >
                <div
                  className={`font-mono-tech text-[23px] font-semibold mb-1 ${
                    m.blue ? 'text-[#7EB3FF]' : 'text-[#D9B56D]'
                  }`}
                >
                  {m.val}
                </div>
                <div className="text-[12px] text-[#F3EFE7] leading-[1.3]">
                  {m.lbl}
                </div>
                <div className="font-mono-tech text-[10px] text-[#A9B0BC] mt-[3px]">
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="px-6 py-[22px] rounded-[16px] bg-[#080A0F]/84 border border-[#287BFF]/40 backdrop-blur-lg flex flex-col justify-between animate-fade-up"
          style={{ animationDelay: '170ms' }}
        >
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#7EB3FF] mb-3.5">
              Why Direct Entry Is Blocked Today
            </div>

            <div className="flex items-start gap-3 px-4 py-3.5 rounded-[10px] mb-3 bg-[#101B30]/70 border border-[#F3EFE7]/10">
              <div className="w-[22px] h-[22px] rounded-full shrink-0 flex items-center justify-center bg-[#287BFF]/20 border border-[#287BFF]/55 font-mono-tech text-[12px] text-[#7EB3FF]">
                !
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#F3EFE7] mb-[3px]">
                  No Verified Minority Stake Sale
                </div>
                <div className="text-[12px] text-[#A9B0BC] leading-[1.4]">
                  No verified secondary minority transaction identified for direct
                  investor entry.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 px-4 py-3.5 rounded-[10px] mb-3 bg-[#101B30]/70 border border-[#F3EFE7]/10">
              <div className="w-[22px] h-[22px] rounded-full shrink-0 flex items-center justify-center bg-[#287BFF]/20 border border-[#287BFF]/55 font-mono-tech text-[12px] text-[#7EB3FF]">
                !
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#F3EFE7] mb-[3px]">
                  No Confirmed Expansion Plan
                </div>
                <div className="text-[12px] text-[#A9B0BC] leading-[1.4]">
                  No confirmed BCCI team expansion tender identified in the research
                  report.
                </div>
              </div>
            </div>
          </div>

          <div className="font-mono-tech text-[11px] text-[#A9B0BC] border-t border-[#F3EFE7]/10 pt-3">
            VERDICT: MONITOR FOR FUTURE CATALYST — DO NOT FORCE ENTRY
          </div>
        </div>
      </div>

      <div
        className="relative z-10 mx-6 md:mx-[56px] mt-[22px] px-[26px] py-[18px] rounded-[14px] border-l-[3px] border-l-[#D9B56D] border-t border-t-[#D9B56D]/22 backdrop-blur-md animate-fade-up"
        style={{
          background:
            'linear-gradient(90deg, rgba(217,181,109,0.16) 0%, rgba(16,27,48,0.82) 100%)',
          animationDelay: '260ms',
        }}
      >
        <div className="font-display italic text-[20px] md:text-[22px] leading-[1.3] text-[#F3EFE7]">
          &ldquo;We do not reject WPL because it lacks potential. We recognise that
          potential alone is insufficient without a verified entry route, reasonable
          valuation and credible exit.&rdquo;
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Source: WPL 2023–2027 Media Rights &amp; 2026 Viewership Report Figures
          </div>
        }
        onOpenNotes={() => setNotesOpen(true)}
      />

      <NotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        notes={meta.notes}
        slideTitle={meta.title}
      />
    </div>
  );
};
