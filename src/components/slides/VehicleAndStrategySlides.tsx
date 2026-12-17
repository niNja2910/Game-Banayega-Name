import React, { useState } from 'react';
import {
  COMPANY_CANDIDATES,
  COMPANY_SCORECARD_ROWS,
  CompanyCandidate,
  SLIDES_META,
} from '../../data/slidesData';
import { NotesDrawer } from '../NotesDrawer';
import { SlideBackdrop } from '../SlideBackdrop';
import { SlideFooter, SlideTopBar } from '../SlideChrome';

export const Slide06: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const [activeCompany, setActiveCompany] = useState<CompanyCandidate['key'] | null>(
    null,
  );
  const meta = SLIDES_META[5];

  return (
    <div
      className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden text-[#F3EFE7]"
      style={{
        background: 'radial-gradient(circle at 20% 20%, #101B30 0%, #080A0F 65%)',
      }}
    >
      <div className="relative z-10 px-6 md:px-[56px] pt-6 md:pt-[30px] pb-2 lg:pb-6 lg:h-full">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-3.5">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D9B56D]">
            <span className="w-6 h-px bg-[#D9B56D]" aria-hidden="true" />
            <span>{meta.tag}</span>
          </div>
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#D9B56D] px-3.5 py-1.5 rounded-full bg-[#D9B56D]/12 border border-[#D9B56D]/35">
            INVESTMENT SCREENING CHAMBER
          </div>
        </div>

        <h2 className="font-display text-[32px] md:text-[38px] font-semibold leading-[1.08] text-[#F3EFE7] mb-5 animate-fade-up">
          We chose the most investable opportunity, not simply the most exciting name.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-7 items-stretch">
          <div className="flex flex-col gap-3.5">
            {COMPANY_CANDIDATES.map((co, idx) => {
              const isSelected = activeCompany === co.key;
              return (
                <button
                  key={co.key}
                  type="button"
                  onClick={() => setActiveCompany(isSelected ? null : co.key)}
                  style={{
                    animationDelay: `${80 + idx * 70}ms`,
                    background: co.winner
                      ? 'linear-gradient(135deg, rgba(217,181,109,0.2) 0%, rgba(16,27,48,0.88) 100%)'
                      : undefined,
                  }}
                  className={`text-left px-[22px] py-[18px] rounded-[14px] border backdrop-blur-lg transition-all cursor-pointer animate-fade-up ${
                    co.winner
                      ? 'border-[#D9B56D]/65 shadow-[0_14px_36px_rgba(217,181,109,0.14)]'
                      : 'bg-[#101B30]/55 border-[#F3EFE7]/12 hover:border-[#D9B56D]/40'
                  } ${isSelected ? 'ring-1 ring-[#D9B56D]' : ''}`}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="text-[17px] font-bold text-[#F3EFE7]">
                      {co.name}
                    </div>
                    <div
                      className={`font-mono-tech text-[24px] font-semibold ${
                        co.winner ? 'text-[#D9B56D]' : 'text-[#A9B0BC]'
                      }`}
                    >
                      {co.score}
                    </div>
                  </div>
                  <div
                    className={`font-mono-tech text-[11px] mb-2 ${
                      co.winner ? 'text-[#D9B56D]' : 'text-[#287BFF]'
                    }`}
                  >
                    {co.owner}
                  </div>
                  <div
                    className={`text-[13px] leading-[1.45] ${
                      co.winner ? 'text-[#F3EFE7]' : 'text-[#A9B0BC]'
                    }`}
                  >
                    {co.description}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="px-[26px] py-[22px] rounded-[16px] bg-[#101B30]/52 border border-[#D9B56D]/25 backdrop-blur-lg animate-fade-up overflow-x-auto"
            style={{ animationDelay: '200ms' }}
          >
            <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#D9B56D] mb-3.5 flex justify-between">
              <span>Weighted Company Scorecard</span>
              <span>Scale / 10</span>
            </div>

            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A9B0BC] text-left py-2.5 px-3.5 border-b border-[#F3EFE7]/14">
                    Evaluation Criteria
                  </th>
                  {(
                    [
                      { key: 'sun', label: 'Sun TV', isSun: true },
                      { key: 'rcb', label: 'RCB', isSun: false },
                      { key: 'lsg', label: 'LSG', isSun: false },
                    ] as const
                  ).map((col) => (
                    <th
                      key={col.key}
                      onClick={() =>
                        setActiveCompany(activeCompany === col.key ? null : col.key)
                      }
                      className={`font-mono-tech text-[11px] tracking-[0.14em] uppercase text-right py-2.5 px-3.5 border-b border-[#F3EFE7]/14 cursor-pointer ${
                        col.isSun ? 'text-[#D9B56D]' : 'text-[#A9B0BC]'
                      } ${activeCompany === col.key ? 'underline underline-offset-4' : ''}`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPANY_SCORECARD_ROWS.map((row) => (
                  <tr key={row.criteria}>
                    <td className="py-[11px] px-3.5 text-[14px] border-b border-[#F3EFE7]/6 text-left font-sans-body text-[#F3EFE7] font-medium">
                      {row.criteria}
                    </td>
                    {(['sun', 'rcb', 'lsg'] as const).map((k) => (
                      <td
                        key={k}
                        className={`py-[11px] px-3.5 text-[14px] border-b border-[#F3EFE7]/6 text-right font-mono-tech transition-colors ${
                          k === 'sun'
                            ? 'text-[#F3EFE7] font-semibold bg-[#D9B56D]/7'
                            : 'text-[#A9B0BC]'
                        } ${
                          activeCompany === k
                            ? 'bg-[#D9B56D]/16 text-[#F3EFE7] font-semibold'
                            : ''
                        }`}
                      >
                        {row[k]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="border-t border-[#D9B56D]/45 pt-3.5 pb-1 px-3.5 text-[18px] font-bold text-[#F3EFE7] text-left">
                    Weighted Score
                  </td>
                  <td className="border-t border-[#D9B56D]/45 pt-3.5 pb-1 px-3.5 text-[18px] font-bold font-mono-tech text-right text-[#D9B56D] bg-[#D9B56D]/7">
                    7.85
                  </td>
                  <td className="border-t border-[#D9B56D]/45 pt-3.5 pb-1 px-3.5 text-[18px] font-bold font-mono-tech text-right text-[#F3EFE7]">
                    5.30
                  </td>
                  <td className="border-t border-[#D9B56D]/45 pt-3.5 pb-1 px-3.5 text-[18px] font-bold font-mono-tech text-right text-[#F3EFE7]">
                    4.95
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
            Source: Group 7 Weighted Company Screening Matrix (Research Report)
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

export const Slide07: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const meta = SLIDES_META[6];

  const metrics = [
    {
      val: '₹4,334.82 Cr',
      lbl: 'FY26 Consolidated Revenue',
      sub: 'FILED FUNDAMENTALS',
      blue: false,
    },
    {
      val: '₹2,214.21 Cr',
      lbl: 'Consolidated EBITDA',
      sub: 'HIGH CASH GENERATION',
      blue: false,
    },
    {
      val: '51.1%',
      lbl: 'EBITDA Margin',
      sub: 'PROFITABILITY ENGINE',
      blue: true,
    },
    {
      val: '₹662.12 Cr',
      lbl: 'Cricket Franchise Income',
      sub: 'SUNRISERS HYDERABAD',
      blue: false,
    },
    {
      val: '15.3%',
      lbl: 'Cricket Share of Revenue',
      sub: 'EMBEDDED EXPOSURE',
      blue: true,
    },
    {
      val: '₹25,066 Cr',
      lbl: 'Market Capitalisation',
      sub: 'FORWARD P/E: 15.5x',
      blue: false,
    },
  ];

  const reasons = [
    {
      num: '01',
      title: 'Listed Investment Vehicle',
      text: 'Transparent public pricing at 15.5x forward earnings.',
    },
    {
      num: '02',
      title: '100% Ownership of Sunrisers Hyderabad',
      text: 'Direct IPL cashflow participation.',
    },
    {
      num: '03',
      title: 'Financial Transparency',
      text: 'Audited quarterly disclosures and governance.',
    },
    {
      num: '04',
      title: 'Exchange-Based Liquidity',
      text: 'Exit on public markets without hunting for a private buyer.',
    },
    {
      num: '05',
      title: 'NRI PIS Route',
      text: 'Eligible repatriable Portfolio Investment Scheme route, subject to eligibility and regulatory compliance.',
    },
  ];

  return (
    <div className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="right-focus"
      />

      <SlideTopBar
        slideTag={meta.tag}
        rightSlot={
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#D9B56D] px-3.5 py-1.5 rounded-full bg-[#101B30]/75 border border-[#D9B56D]/40">
            SUN TV NETWORK LTD · LISTED VEHICLE
          </div>
        }
      />

      <div className="relative z-10 px-6 md:px-[56px] pt-[18px] grid grid-cols-1 lg:grid-cols-[700px_1fr] gap-9 items-start">
        <div>
          <h2 className="font-display text-[34px] md:text-[42px] font-semibold leading-[1.08] text-[#F3EFE7] mb-2.5 animate-fade-up">
            Invest in the ecosystem behind the team.
          </h2>
          <div
            className="font-display italic text-[19px] text-[#D9B56D] mb-5 animate-fade-up"
            style={{ animationDelay: '90ms' }}
          >
            &ldquo;We are not asking you to acquire an expensive standalone franchise.
            We are proposing exposure through an established listed business.&rdquo;
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3.5 animate-fade-up"
            style={{ animationDelay: '170ms' }}
          >
            {metrics.map((m) => (
              <div
                key={m.lbl}
                className="px-[18px] py-4 rounded-[12px] bg-[#101B30]/72 border border-[#D9B56D]/25 backdrop-blur-md hover:border-[#D9B56D]/60 transition-colors"
              >
                <div
                  className={`font-mono-tech text-[23px] lg:text-[25px] font-semibold mb-1 ${
                    m.blue ? 'text-[#7EB3FF]' : 'text-[#D9B56D]'
                  }`}
                >
                  {m.val}
                </div>
                <div className="text-[12px] text-[#F3EFE7]">{m.lbl}</div>
                <div className="font-mono-tech text-[10px] text-[#A9B0BC] mt-0.5">
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="md:mt-[64px] p-6 rounded-[16px] bg-[#080A0F]/82 border border-[#D9B56D]/30 backdrop-blur-lg animate-fade-up"
          style={{ animationDelay: '250ms' }}
        >
          <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#D9B56D] mb-4">
            Why Sun TV Ranks #1
          </div>
          <div className="divide-y divide-[#F3EFE7]/8">
            {reasons.map((r) => (
              <div
                key={r.num}
                className="flex items-start gap-3 py-2.5 text-[13.5px] leading-[1.4] text-[#F3EFE7]"
              >
                <span className="font-mono-tech text-[11px] text-[#D9B56D] pt-0.5 shrink-0">
                  {r.num}
                </span>
                <span>
                  <strong className="font-semibold">{r.title}</strong> — {r.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Source: Sun TV Network Ltd. FY26 Filed Financials &amp; Market Data (Research
            Report)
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

export const Slide08: React.FC = () => {
  const [notesOpen, setNotesOpen] = useState(false);
  const [metConditions, setMetConditions] = useState<number[]>([]);
  const meta = SLIDES_META[7];

  const conditions = [
    {
      num: 'CONDITION 01',
      text: 'Official BCCI expansion or WPL tender materially above ₹7.09 Cr/match.',
    },
    {
      num: 'CONDITION 02',
      text: 'Verified seller & valuation ≥15% below prior transaction benchmark.',
    },
    {
      num: 'CONDITION 03',
      text: 'Information rights, tag-along rights & a defined exit window.',
    },
    {
      num: 'CONDITION 04',
      text: 'BCCI route & FEMA compliance cleared by legal counsel.',
    },
  ];

  const toggleCondition = (idx: number) => {
    setMetConditions((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const allMet = metConditions.length === 4;

  return (
    <div className="relative w-full lg:h-full overflow-x-hidden lg:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="center-radial"
      />

      <SlideTopBar
        slideTag={meta.tag}
        rightSlot={
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#F3EFE7] px-3.5 py-1.5 rounded-full bg-[#101B30]/80 border border-[#D9B56D]/40">
            TOTAL MANDATE: USD 5M (~₹46.7 CR)
          </div>
        }
      />

      <div className="relative z-10 px-6 md:px-[56px] pt-4">
        <h2 className="font-display text-[32px] md:text-[40px] font-semibold leading-[1.08] text-[#F3EFE7] mb-[18px] animate-fade-up">
          USD 5 million. Two strategic pathways. One disciplined allocation.
        </h2>
      </div>

      {/* Animated 70:30 Split Bar */}
      <div
        className="relative z-10 px-6 md:px-[56px] mb-[22px] animate-fade-up"
        style={{ animationDelay: '100ms' }}
      >
        <div className="sm:h-[44px] rounded-[12px] overflow-hidden flex flex-col sm:flex-row border border-[#F3EFE7]/18 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
          <div
            className="w-full sm:w-[70%] py-2.5 sm:py-0 text-[#080A0F] flex items-center justify-between px-4 md:px-[22px] font-mono-tech font-bold text-[12px] md:text-[14px] animate-bar-fill"
            style={{
              background: 'linear-gradient(90deg, #B88E3D, #D9B56D)',
            }}
          >
            <span className="truncate">70% · PRIMARY INVESTMENT</span>
            <span className="whitespace-nowrap shrink-0 ml-2">
              USD 3.5M (~₹32.7 Cr)
            </span>
          </div>
          <div
            className="w-full sm:w-[30%] py-2.5 sm:py-0 text-[#F3EFE7] flex items-center justify-between px-4 md:px-[18px] font-mono-tech font-bold text-[12px] md:text-[14px]"
            style={{
              background: 'linear-gradient(90deg, #1A56C4, #287BFF)',
            }}
          >
            <span className="truncate">30% · RESERVE</span>
            <span className="whitespace-nowrap shrink-0 ml-2">USD 1.5M</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-6 md:px-[56px] grid grid-cols-1 md:grid-cols-[1fr_1.25fr] gap-6">
        <div
          className="px-6 py-[22px] rounded-[16px] bg-[#101B30]/74 border border-[#D9B56D]/45 backdrop-blur-lg flex flex-col justify-between animate-fade-up"
          style={{ animationDelay: '180ms' }}
        >
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#D9B56D] mb-2">
              Pathway 01 · Immediate Core Deployment
            </div>
            <div className="font-mono-tech text-[30px] md:text-[32px] font-semibold text-[#F3EFE7] mb-1">
              USD 3.5 MILLION
            </div>
            <div className="font-mono-tech text-[13px] text-[#D9B56D] mb-3.5">
              Sun TV Network Ltd. · Approx. ₹32.7 Crore
            </div>
            <p className="text-[13.5px] leading-[1.5] text-[#A9B0BC] mb-3.5">
              Deployed into Sun TV Network for immediate, liquid, cash-generative
              exposure to Sunrisers Hyderabad and India&apos;s media ecosystem.
            </p>
          </div>
          <div className="px-3.5 py-2.5 rounded-[8px] bg-[#D9B56D]/12 border border-[#D9B56D]/30 font-mono-tech text-[11px] text-[#D9B56D] flex justify-between items-center gap-2">
            <span>STATUS: PRIMARY DEPLOYMENT</span>
            <span>EXCHANGE LIQUIDITY</span>
          </div>
        </div>

        <div
          className="px-6 py-[22px] rounded-[16px] bg-[#080A0F]/84 border border-[#287BFF]/45 backdrop-blur-lg flex flex-col justify-between animate-fade-up"
          style={{ animationDelay: '240ms' }}
        >
          <div>
            <div className="flex justify-between items-center gap-2 mb-2">
              <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7EB3FF]">
                Pathway 02 · Conditional Investment Reserve (Not Immediately Deployed)
              </div>
            </div>
            <div className="font-mono-tech text-[30px] md:text-[32px] font-semibold text-[#F3EFE7] mb-1">
              USD 1.5 MILLION
            </div>
            <div className="font-mono-tech text-[13px] text-[#7EB3FF] mb-3.5">
              Franchise Opportunity (RCB Preferred Target) · Approx. ₹14 Crore
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3.5">
              {conditions.map((c, idx) => {
                const checked = metConditions.includes(idx);
                return (
                  <button
                    key={c.num}
                    type="button"
                    onClick={() => toggleCondition(idx)}
                    className={`text-left px-3 py-2.5 rounded-[8px] border text-[12px] leading-[1.38] transition-all cursor-pointer ${
                      checked
                        ? 'bg-[#287BFF]/20 border-[#7EB3FF] text-[#F3EFE7]'
                        : 'bg-[#101B30]/70 border-[#287BFF]/25 text-[#F3EFE7] hover:border-[#7EB3FF]/60'
                    }`}
                  >
                    <span className="flex justify-between items-center font-mono-tech text-[10px] text-[#7EB3FF] mb-[3px]">
                      <span>{c.num}</span>
                      <span>{checked ? 'MET ✓' : 'TEST'}</span>
                    </span>
                    {c.text}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`px-3.5 py-2.5 rounded-[8px] border font-mono-tech text-[11px] flex justify-between items-center gap-2 transition-colors ${
              allMet
                ? 'bg-[#287BFF]/20 border-[#7EB3FF]/60 text-[#7EB3FF]'
                : 'bg-[#D9B56D]/12 border-[#D9B56D]/30 text-[#D9B56D]'
            }`}
          >
            <span>DEADLINE: 31 DECEMBER 2027</span>
            <span>
              {allMet
                ? 'ALL 4 MET → RELEASE TO FRANCHISE'
                : 'IF UNMET → REDIRECT TO SUN TV'}
            </span>
          </div>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Note: Conditional reserve is not an executed transaction; released only if
            all 4 conditions are met.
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
