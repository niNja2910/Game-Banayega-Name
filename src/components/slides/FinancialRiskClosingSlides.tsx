import React, { useState } from 'react';
import {
  SCENARIOS,
  SLIDES_META,
  ScenarioKey,
} from '../../data/slidesData';
import { NotesDrawer } from '../NotesDrawer';
import { SlideBackdrop } from '../SlideBackdrop';
import { SlideFooter, SlideTopBar } from '../SlideChrome';

export const Slide09: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey>('base');
  const meta = SLIDES_META[8];

  const active = SCENARIOS[selectedScenario];

  return (
    <div
      className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden text-[#F3EFE7]"
      style={{
        background: 'radial-gradient(circle at 80% 80%, #101B30 0%, #080A0F 65%)',
      }}
    >
      <div className="relative z-10 px-6 md:px-[56px] pt-6 md:pt-[30px] pb-2 lg:pb-6 lg:h-full">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-3.5">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D9B56D]">
            <span className="w-6 h-px bg-[#D9B56D]" aria-hidden="true" />
            <span>{meta.tag}</span>
          </div>
          <div className="font-mono-tech text-[10px] tracking-[0.12em] text-[#A9B0BC] px-3.5 py-1.5 rounded-full bg-[#101B30]/70 border border-[#F3EFE7]/16">
            100% SUN TV DEPLOYMENT MODEL · NOT GUARANTEED
          </div>
        </div>

        <h2 className="font-display text-[32px] md:text-[40px] font-semibold leading-[1.08] text-[#F3EFE7] mb-5 animate-fade-up">
          What could your capital become over five years?
        </h2>

        <div
          className="flex flex-wrap justify-between items-center gap-4 px-7 py-5 rounded-[16px] mb-[22px] border border-[#D9B56D]/50 shadow-[0_16px_40px_rgba(0,0,0,0.45)] animate-fade-up"
          style={{
            background:
              'linear-gradient(90deg, rgba(217,181,109,0.18) 0%, rgba(16,27,48,0.78) 60%, rgba(16,27,48,0.55) 100%)',
            animationDelay: '80ms',
          }}
        >
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#D9B56D] mb-1">
              {active.label}-Case Modelled Outcome (100% Sun TV Scenario)
            </div>
            <div className="font-mono-tech text-[28px] md:text-[38px] font-semibold text-[#F3EFE7]">
              USD 5.00M &rarr;{' '}
              <span className="text-[#D9B56D]">
                USD {active.proceeds.replace('$', '')}
              </span>
            </div>
          </div>

          <div className="text-right md:pl-7 md:border-l md:border-[#F3EFE7]/16">
            <div className="font-mono-tech text-[30px] md:text-[36px] font-semibold text-[#D9B56D]">
              {active.irr}
            </div>
            <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#A9B0BC] uppercase">
              {active.label}-CASE IRR (USD NET)
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-[26px] items-stretch">
          <div
            className="px-6 py-5 rounded-[16px] bg-[#101B30]/56 border border-[#D9B56D]/25 backdrop-blur-lg animate-fade-up overflow-x-auto"
            style={{ animationDelay: '160ms' }}
          >
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#D9B56D] mb-3 flex justify-between gap-2">
              <span>Modelled Financial Scenarios (USD 5M in Sun TV)</span>
              <span>5-Year Horizon</span>
            </div>

            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#A9B0BC] text-left py-2.5 px-3 border-b border-[#F3EFE7]/14">
                    Metric
                  </th>
                  {(['conservative', 'base', 'optimistic'] as const).map((k) => {
                    const isSelected = selectedScenario === k;
                    return (
                      <th
                        key={k}
                        onClick={() => setSelectedScenario(k)}
                        className={`font-mono-tech text-[11px] tracking-[0.12em] uppercase text-right py-2.5 px-3 border-b border-[#F3EFE7]/14 cursor-pointer transition-colors ${
                          k === 'base' || isSelected
                            ? 'text-[#D9B56D]'
                            : 'text-[#A9B0BC] hover:text-[#F3EFE7]'
                        } ${isSelected ? 'underline underline-offset-4' : ''}`}
                      >
                        {SCENARIOS[k].label}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Total net proceeds', field: 'proceeds' as const },
                  { label: 'ROI', field: 'roi' as const },
                  { label: 'CAGR', field: 'cagr' as const },
                  { label: 'MOIC', field: 'moic' as const },
                  { label: 'IRR', field: 'irr' as const },
                ].map((row, idx, arr) => (
                  <tr key={row.label}>
                    <td
                      className={`py-3 px-3 text-[14px] text-left font-sans-body text-[#F3EFE7] font-medium ${
                        idx < arr.length - 1 ? 'border-b border-[#F3EFE7]/6' : ''
                      }`}
                    >
                      {row.label}
                    </td>
                    {(['conservative', 'base', 'optimistic'] as const).map((k) => {
                      const isSel = selectedScenario === k;
                      return (
                        <td
                          key={k}
                          onClick={() => setSelectedScenario(k)}
                          className={`py-3 px-3 text-[15px] text-right font-mono-tech cursor-pointer transition-colors ${
                            idx < arr.length - 1 ? 'border-b border-[#F3EFE7]/6' : ''
                          } ${
                            isSel
                              ? 'text-[#D9B56D] font-semibold bg-[#D9B56D]/10'
                              : k === 'base'
                                ? 'text-[#D9B56D]/85 font-semibold bg-[#D9B56D]/5'
                                : 'text-[#A9B0BC]'
                          }`}
                        >
                          {SCENARIOS[k][row.field]}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="flex flex-col gap-4 animate-fade-up"
            style={{ animationDelay: '220ms' }}
          >
            <div className="px-5 py-[18px] rounded-[16px] bg-[#101B30]/48 border border-[#F3EFE7]/12 flex-1 flex flex-col justify-between">
              <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#D9B56D] mb-1 flex justify-between">
                <span>5-Year Net Proceeds Horizon</span>
                <span>USD Millions</span>
              </div>

              <svg
                viewBox="0 0 420 155"
                className="w-full h-[145px]"
                role="img"
                aria-label="5-Year Net Proceeds Horizon Chart showing Conservative $5.16M, Base $6.77M, and Optimistic $8.53M"
              >
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#B88E3D" />
                    <stop offset="100%" stopColor="#D9B56D" />
                  </linearGradient>
                </defs>

                <line
                  x1="40"
                  y1="125"
                  x2="395"
                  y2="125"
                  stroke="rgba(243,239,231,0.15)"
                  strokeWidth="1"
                />
                <line
                  x1="40"
                  y1="75"
                  x2="395"
                  y2="75"
                  stroke="rgba(243,239,231,0.08)"
                  strokeDasharray="3 3"
                />
                <line
                  x1="40"
                  y1="25"
                  x2="395"
                  y2="25"
                  stroke="rgba(243,239,231,0.08)"
                  strokeDasharray="3 3"
                />

                {/* Optimistic */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedScenario('optimistic')}
                  opacity={selectedScenario === 'optimistic' ? 1 : 0.72}
                >
                  <path
                    d="M 40 100 Q 210 68 355 24"
                    fill="none"
                    stroke="#287BFF"
                    strokeWidth={selectedScenario === 'optimistic' ? 3.5 : 2.5}
                    strokeDasharray="5 4"
                  />
                  <circle cx="355" cy="24" r="4.5" fill="#287BFF" />
                  <text
                    x="364"
                    y="28"
                    fill="#7EB3FF"
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                    fontWeight={selectedScenario === 'optimistic' ? '700' : '400'}
                  >
                    $8.53M
                  </text>
                </g>

                {/* Base */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedScenario('base')}
                  opacity={selectedScenario === 'base' ? 1 : 0.75}
                >
                  <path
                    d="M 40 100 Q 210 82 355 56"
                    fill="none"
                    stroke="url(#goldGrad)"
                    strokeWidth={selectedScenario === 'base' ? 3.8 : 2.8}
                    className="animate-draw-line"
                  />
                  <circle cx="40" cy="100" r="4.5" fill="#F3EFE7" />
                  <circle cx="355" cy="56" r="5.5" fill="#D9B56D" />
                  <text
                    x="364"
                    y="60"
                    fill="#D9B56D"
                    fontFamily="JetBrains Mono"
                    fontSize="12"
                    fontWeight="600"
                  >
                    $6.77M
                  </text>
                </g>

                {/* Conservative */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedScenario('conservative')}
                  opacity={selectedScenario === 'conservative' ? 1 : 0.72}
                >
                  <path
                    d="M 40 100 Q 210 98 355 95"
                    fill="none"
                    stroke="#A9B0BC"
                    strokeWidth={selectedScenario === 'conservative' ? 3.2 : 2}
                    className="animate-draw-line"
                  />
                  <circle cx="355" cy="95" r="4" fill="#A9B0BC" />
                  <text
                    x="364"
                    y="99"
                    fill="#A9B0BC"
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                    fontWeight={selectedScenario === 'conservative' ? '700' : '400'}
                  >
                    $5.16M
                  </text>
                </g>

                <text
                  x="32"
                  y="142"
                  fill="#A9B0BC"
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                >
                  Yr 0 ($5.0M)
                </text>
                <text
                  x="335"
                  y="142"
                  fill="#A9B0BC"
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                >
                  Year 5
                </text>
              </svg>
            </div>

            <div className="px-5 py-4 rounded-[14px] bg-[#080A0F]/72 border border-[#287BFF]/28">
              <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7EB3FF] mb-2">
                Key Modelling Assumptions
              </div>
              <div className="grid grid-cols-2 gap-x-3.5 gap-y-1.5 text-[12.5px] text-[#A9B0BC]">
                <div>
                  <span className="text-[#D9B56D] mr-1">&bull;</span>5-year investment
                  horizon
                </div>
                <div>
                  <span className="text-[#D9B56D] mr-1">&bull;</span>Taxes &amp;
                  transaction expenses
                </div>
                <div>
                  <span className="text-[#D9B56D] mr-1">&bull;</span>Dividend
                  assumptions
                </div>
                <div>
                  <span className="text-[#D9B56D] mr-1">&bull;</span>3% annual INR
                  depreciation
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] leading-[1.4] text-[#A9B0BC] opacity-85 max-w-[960px]">
            DISCLOSURE: Modelled projections only, not guaranteed returns. Figures above
            represent a 100% Sun TV deployment scenario from the research report; the
            actual blended return of the proposed 70:30 portfolio requires separate
            modelling.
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

export const Slide10: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const [focusedRisk, setFocusedRisk] = useState<string | null>(null);
  const meta = SLIDES_META[9];

  const remainingRisks = [
    {
      factor: 'Franchise valuation compression',
      mitigation:
        'Enter only at a meaningful discount (≥15% below prior transaction benchmark).',
    },
    {
      factor: 'BCCI approval requirements',
      mitigation:
        'Make formal BCCI approval a strict condition precedent to closing.',
    },
    {
      factor: 'Rupee depreciation',
      mitigation:
        'Model 3% annual INR depreciation in base returns and assess FX hedging.',
    },
    {
      factor: 'Linear TV decline',
      mitigation:
        "Monitor Sun TV's segment results and digital transition closely.",
    },
    {
      factor: 'Regulatory and tax changes',
      mitigation:
        'Obtain specialist NRI tax & FEMA legal advice prior to execution.',
    },
  ];

  return (
    <div
      className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden text-[#F3EFE7]"
      style={{
        background: 'radial-gradient(circle at 50% 10%, #101B30 0%, #080A0F 65%)',
      }}
    >
      <div className="relative z-10 px-6 md:px-[56px] pt-6 md:pt-[30px] pb-2 lg:pb-6 lg:h-full">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-3.5">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D9B56D]">
            <span className="w-6 h-px bg-[#D9B56D]" aria-hidden="true" />
            <span>{meta.tag}</span>
          </div>
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7EB3FF] px-3.5 py-1.5 rounded-full bg-[#287BFF]/14 border border-[#287BFF]/40">
            INVESTOR RISK CONTROL ROOM
          </div>
        </div>

        <h2 className="font-display text-[32px] md:text-[38px] font-semibold leading-[1.08] text-[#F3EFE7] mb-[18px] animate-fade-up">
          A credible investment proposition does not hide its risks. It anticipates
          them.
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-[18px] mb-[18px] animate-fade-up"
          style={{ animationDelay: '90ms' }}
        >
          <div
            className="px-[22px] py-[18px] rounded-[14px] border border-[#D9B56D]/55 flex flex-col gap-1.5"
            style={{
              background:
                'linear-gradient(135deg, rgba(217,181,109,0.16) 0%, rgba(16,27,48,0.85) 100%)',
            }}
          >
            <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#D9B56D]">
              Priority Risk 01 · Ecosystem Repricing
            </div>
            <div className="text-[17px] font-bold text-[#F3EFE7]">
              Media-Rights Renewal After 2027
            </div>
            <div className="text-[13.5px] text-[#A9B0BC] leading-[1.45]">
              <strong className="text-[#F3EFE7]">Mitigation:</strong> Monitor rights
              economics continuously; avoid paying entry multiples that assume
              aggressive rights inflation.
            </div>
          </div>

          <div
            className="px-[22px] py-[18px] rounded-[14px] border border-[#D9B56D]/55 flex flex-col gap-1.5"
            style={{
              background:
                'linear-gradient(135deg, rgba(217,181,109,0.16) 0%, rgba(16,27,48,0.85) 100%)',
            }}
          >
            <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#D9B56D]">
              Priority Risk 02 · Liquidity Protection
            </div>
            <div className="text-[17px] font-bold text-[#F3EFE7]">
              Private Minority Exit Difficulty
            </div>
            <div className="text-[13.5px] text-[#A9B0BC] leading-[1.45]">
              <strong className="text-[#F3EFE7]">Mitigation:</strong> Keep 70% in
              exchange-listed Sun TV; for the 30% reserve, negotiate binding tag-along
              and exit rights upfront.
            </div>
          </div>
        </div>

        <div
          className="px-6 py-4 rounded-[16px] bg-[#101B30]/52 border border-[#F3EFE7]/12 backdrop-blur-lg animate-fade-up overflow-x-auto"
          style={{ animationDelay: '180ms' }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#287BFF] py-2 px-3 border-b border-[#F3EFE7]/12">
                  Identified Risk Factor
                </th>
                <th className="text-left font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#287BFF] py-2 px-3 border-b border-[#F3EFE7]/12">
                  Pre-Engineered Mitigation Pathway
                </th>
              </tr>
            </thead>
            <tbody>
              {remainingRisks.map((r, idx) => {
                const isActive = focusedRisk === r.factor;
                return (
                  <tr
                    key={r.factor}
                    onClick={() =>
                      setFocusedRisk(isActive ? null : r.factor)
                    }
                    className={`cursor-pointer transition-colors ${
                      isActive ? 'bg-[#D9B56D]/8' : 'hover:bg-[#F3EFE7]/3'
                    }`}
                  >
                    <td
                      className={`py-[11px] px-3 text-[14px] text-[#F3EFE7] font-semibold w-[38%] ${
                        idx < remainingRisks.length - 1
                          ? 'border-b border-[#F3EFE7]/6'
                          : ''
                      }`}
                    >
                      {r.factor}
                    </td>
                    <td
                      className={`py-[11px] px-3 text-[14px] ${
                        isActive ? 'text-[#F3EFE7]' : 'text-[#A9B0BC]'
                      } ${
                        idx < remainingRisks.length - 1
                          ? 'border-b border-[#F3EFE7]/6'
                          : ''
                      }`}
                    >
                      {r.mitigation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Source: Group 7 Risk &amp; Regulatory Mitigation Framework (Research Report)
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

export const Slide11: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const meta = SLIDES_META[10];

  return (
    <div
      className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden text-[#F3EFE7]"
      style={{
        background: 'radial-gradient(circle at 80% 15%, #101B30 0%, #080A0F 65%)',
      }}
    >
      <div className="relative z-10 px-6 md:px-[56px] pt-6 md:pt-[30px] pb-2 lg:pb-6 lg:h-full">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-3">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D9B56D]">
            <span className="w-6 h-px bg-[#D9B56D]" aria-hidden="true" />
            <span>{meta.tag}</span>
          </div>
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#D9B56D] px-3.5 py-1.5 rounded-full bg-[#D9B56D]/14 border border-[#D9B56D]/45">
            FORMAL MANDATE PROPOSAL
          </div>
        </div>

        <h2 className="font-display text-[36px] md:text-[44px] font-semibold leading-[1.05] text-[#F3EFE7] mb-5 animate-fade-up">
          Accessibility. Discipline. Flexibility.
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-[18px] animate-fade-up"
          style={{ animationDelay: '90ms' }}
        >
          <div className="px-5 py-4 rounded-[14px] bg-[#101B30]/65 border border-[#D9B56D]/30">
            <div className="font-mono-tech text-[12px] tracking-[0.18em] text-[#D9B56D] mb-1.5">
              01 · ACCESSIBILITY
            </div>
            <div className="text-[13.5px] text-[#F3EFE7] leading-[1.45]">
              A listed, currently tradeable investment vehicle with transparent pricing.
            </div>
          </div>

          <div className="px-5 py-4 rounded-[14px] bg-[#101B30]/65 border border-[#D9B56D]/30">
            <div className="font-mono-tech text-[12px] tracking-[0.18em] text-[#D9B56D] mb-1.5">
              02 · DISCIPLINE
            </div>
            <div className="text-[13.5px] text-[#F3EFE7] leading-[1.45]">
              No immediate commitment to an expensive, illiquid private franchise.
            </div>
          </div>

          <div className="px-5 py-4 rounded-[14px] bg-[#101B30]/65 border border-[#D9B56D]/30">
            <div className="font-mono-tech text-[12px] tracking-[0.18em] text-[#D9B56D] mb-1.5">
              03 · FLEXIBILITY
            </div>
            <div className="text-[13.5px] text-[#F3EFE7] leading-[1.45]">
              Capital can be redirected into Sun TV if the conditional opportunity
              does not materialise.
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-[22px] mb-[18px] animate-fade-up"
          style={{ animationDelay: '170ms' }}
        >
          <div className="px-[22px] py-[18px] rounded-[14px] bg-[#101B30]/52 border border-[#F3EFE7]/12">
            <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#D9B56D] mb-2.5">
              Final Allocation Recommendation
            </div>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left font-mono-tech text-[10px] text-[#A9B0BC] pb-2 border-b border-[#F3EFE7]/12">
                    Investment
                  </th>
                  <th className="text-left font-mono-tech text-[10px] text-[#A9B0BC] pb-2 border-b border-[#F3EFE7]/12">
                    Amount
                  </th>
                  <th className="text-right font-mono-tech text-[10px] text-[#A9B0BC] pb-2 border-b border-[#F3EFE7]/12">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-[9px] text-[14px] border-b border-[#F3EFE7]/6 text-[#F3EFE7]">
                    Sun TV Network
                  </td>
                  <td className="py-[9px] text-[14px] border-b border-[#F3EFE7]/6 font-mono-tech text-[#D9B56D] font-semibold">
                    USD 3.5M
                  </td>
                  <td className="py-[9px] text-[13px] border-b border-[#F3EFE7]/6 text-[#A9B0BC] text-right">
                    Primary investment
                  </td>
                </tr>
                <tr>
                  <td className="py-[9px] text-[14px] border-b border-[#F3EFE7]/6 text-[#F3EFE7]">
                    Franchise opportunity
                  </td>
                  <td className="py-[9px] text-[14px] border-b border-[#F3EFE7]/6 font-mono-tech text-[#D9B56D] font-semibold">
                    USD 1.5M
                  </td>
                  <td className="py-[9px] text-[13px] border-b border-[#F3EFE7]/6 text-[#A9B0BC] text-right">
                    Conditional reserve
                  </td>
                </tr>
                <tr>
                  <td className="pt-2.5 text-[14px] border-t border-[#D9B56D]/40 font-bold text-[#F3EFE7]">
                    Total Mandate
                  </td>
                  <td className="pt-2.5 text-[14px] border-t border-[#D9B56D]/40 font-bold font-mono-tech text-[#D9B56D]">
                    USD 5.0M
                  </td>
                  <td className="pt-2.5 text-[13px] border-t border-[#D9B56D]/40 font-bold text-[#A9B0BC] text-right">
                    Five-year mandate
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="px-[22px] py-[18px] rounded-[14px] bg-[#101B30]/52 border border-[#F3EFE7]/12">
            <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#D9B56D] mb-2.5">
              Execution &amp; Repatriable Exit Pathways
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h4 className="text-[13px] font-bold text-[#F3EFE7] mb-1.5">
                  Sun TV Network (Listed)
                </h4>
                <ul className="space-y-1 text-[12.5px] text-[#A9B0BC] leading-[1.5]">
                  <li>
                    <span className="text-[#287BFF] mr-1">&rarr;</span>Eligible NRI
                    repatriable PIS route
                  </li>
                  <li>
                    <span className="text-[#287BFF] mr-1">&rarr;</span>Exchange-based
                    sale
                  </li>
                  <li>
                    <span className="text-[#287BFF] mr-1">&rarr;</span>Repatriation
                    of net proceeds subject to applicable rules
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-[#F3EFE7] mb-1.5">
                  Private Franchise (Reserve)
                </h4>
                <ul className="space-y-1 text-[12.5px] text-[#A9B0BC] leading-[1.5]">
                  <li>
                    <span className="text-[#287BFF] mr-1">&rarr;</span>Negotiated
                    minority investment
                  </li>
                  <li>
                    <span className="text-[#287BFF] mr-1">&rarr;</span>BCCI &amp; FEMA
                    compliance
                  </li>
                  <li>
                    <span className="text-[#287BFF] mr-1">&rarr;</span>Tag-along,
                    secondary sale or negotiated exit
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="px-6 py-4 rounded-[14px] border-l-[3px] border-[#D9B56D] font-display italic text-[19px] md:text-[21px] leading-[1.3] text-[#F3EFE7] animate-fade-up"
          style={{
            background:
              'linear-gradient(90deg, rgba(217,181,109,0.18) 0%, rgba(16,27,48,0.82) 100%)',
            animationDelay: '250ms',
          }}
        >
          &ldquo;We are not asking you to invest in the excitement of a cricket season.
          We are inviting you to participate in the business infrastructure that makes
          that excitement commercially valuable.&rdquo;
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Subject to NRI PIS eligibility, FEMA, BCCI, and tax counsel verification.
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

export const Slide12: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const meta = SLIDES_META[11];

  return (
    <div className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="closing"
      />

      <SlideTopBar slideTag={meta.tag} />

      <div className="relative z-10 py-14 lg:py-0 lg:h-[calc(100%-140px)] min-h-[380px] flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-20">
        <div
          className="font-mono-tech text-[12px] sm:text-[13px] md:text-[14px] tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#A9B0BC] mb-2.5 animate-fade-up"
          style={{ animationDelay: '70ms' }}
        >
          THE GAME IS BIGGER THAN THE BOUNDARY.
        </div>
        <div
          className="font-mono-tech text-[13px] sm:text-[14px] md:text-[16px] tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#D9B56D] mb-7 animate-fade-up"
          style={{ animationDelay: '150ms' }}
        >
          THE OPPORTUNITY IS BIGGER THAN THE GAME.
        </div>
        <h1
          className="font-display text-[52px] sm:text-[68px] lg:text-[86px] font-semibold leading-none text-[#F3EFE7] mb-7 animate-fade-up"
          style={{
            textShadow: '0 12px 48px rgba(0,0,0,0.8)',
            animationDelay: '230ms',
          }}
        >
          Thank You.
        </h1>
        <div
          className="px-8 py-3.5 rounded-full bg-[#101B30]/72 border border-[#D9B56D]/45 backdrop-blur-lg font-mono-tech text-[13px] tracking-[0.24em] text-[#D9B56D] animate-fade-up"
          style={{ animationDelay: '310ms' }}
        >
          THE GAME BEYOND THE GAME
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[12px] tracking-[0.14em] text-[#A9B0BC]">
            <strong className="text-[#F3EFE7] font-medium">Group 7</strong> &nbsp;|&nbsp;
            Section B &nbsp;|&nbsp; IIM Rohtak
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
