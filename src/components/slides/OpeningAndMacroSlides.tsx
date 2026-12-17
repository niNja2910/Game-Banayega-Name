import React, { useState } from 'react';
import { REVENUE_ENGINES, SLIDES_META, TEAM_MEMBERS } from '../../data/slidesData';
import { SlideBackdrop } from '../SlideBackdrop';
import { SlideFooter, SlideTopBar } from '../SlideChrome';

export const Slide01: React.FC = () => {
  const meta = SLIDES_META[0];

  return (
    <div className="relative w-full sm:h-full flex flex-col justify-between overflow-x-hidden sm:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="hero"
        showGlow
      />

      <SlideTopBar
        slideTag={meta.tag}
        rightSlot={
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#A9B0BC] px-3.5 py-[6px] rounded-full bg-[#101B30]/58 border border-[#D9B56D]/25 backdrop-blur-md">
            MANAGERIAL COMMUNICATION · IIM ROHTAK
          </div>
        }
      />

      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center px-6 sm:px-[56px] py-3 max-w-[780px]">
        <div
          className="font-mono-tech text-[12px] tracking-[0.24em] uppercase text-[#287BFF] mb-2.5 animate-fade-up"
          style={{ animationDelay: '60ms' }}
        >
          Private NRI Wealth Briefing
        </div>

        <h1
          className="font-display font-semibold text-[42px] sm:text-[68px] leading-[0.95] tracking-[-0.02em] text-[#F3EFE7] mb-4 animate-fade-up"
          style={{
            textShadow: '0 12px 40px rgba(0,0,0,0.75)',
            animationDelay: '130ms',
          }}
        >
          THE GAME
          <br />
          <span className="gold-gradient-text">BEYOND THE GAME</span>
        </h1>

        <div
          className="border-l-2 border-[#D9B56D] pl-5 mb-[18px] animate-fade-up"
          style={{ animationDelay: '210ms' }}
        >
          <div className="text-[18px] sm:text-[20px] font-medium text-[#F3EFE7] tracking-[0.01em] mb-0.5">
            India&apos;s Sports &amp; Entertainment Economy
          </div>
          <div className="text-[14px] sm:text-[15px] font-light text-[#A9B0BC] tracking-[0.02em]">
            A Five-Year Investment Proposition
          </div>
        </div>

        <div
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 px-5 sm:px-6 py-3 rounded-[14px] bg-[#101B30]/65 border border-[#D9B56D]/35 backdrop-blur-lg mb-[18px] self-start animate-fade-up"
          style={{
            boxShadow:
              '0 20px 50px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(243, 239, 231, 0.08)',
            animationDelay: '290ms',
          }}
        >
          <div className="flex flex-col gap-0.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A9B0BC]">
              Proposed Capital
            </span>
            <span className="font-mono-tech text-[20px] font-semibold text-[#D9B56D]">
              USD 5,000,000
            </span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-[#F3EFE7]/16" />
          <div className="flex flex-col gap-0.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A9B0BC]">
              Mandate Horizon
            </span>
            <span className="text-[17px] font-semibold text-[#F3EFE7]">
              Five-Year Investment Horizon
            </span>
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: '370ms' }}>
          <div className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#D9B56D] mb-2">
            Presented By · Investment Advisory Team
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3.5 gap-y-2 max-w-[680px]">
            {TEAM_MEMBERS.map((m) => (
              <div
                key={m.id}
                className="px-3 py-1.5 rounded-[10px] bg-[#080A0F]/72 border border-[#F3EFE7]/12 backdrop-blur-md flex flex-col gap-0.5 hover:border-[#D9B56D]/45 transition-colors"
              >
                <span className="text-[12.5px] font-semibold text-[#F3EFE7]">
                  {m.name}
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[#D9B56D]">
                  {m.id}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[12px] tracking-[0.14em] text-[#A9B0BC]">
            <strong className="text-[#F3EFE7] font-medium">Group 7</strong> &nbsp;|&nbsp;
            Section B &nbsp;|&nbsp; IIM Rohtak
          </div>
        }
      />
    </div>
  );
};

export const Slide02: React.FC = () => {
  const [selectedEngine, setSelectedEngine] = useState<string | null>(null);
  const meta = SLIDES_META[1];

  const activeEngine = REVENUE_ENGINES.find((e) => e.name === selectedEngine);

  return (
    <div className="relative w-full sm:h-full flex flex-col justify-between overflow-x-hidden sm:overflow-hidden bg-[#080A0F] text-[#F3EFE7]">
      <SlideBackdrop
        imageSrc={meta.bgImage}
        imageAlt={meta.bgAlt}
        variant="right-focus"
      />

      <SlideTopBar
        slideTag={meta.tag}
        rightSlot={
          <div className="flex flex-wrap gap-2 items-center">
            <span className="font-mono-tech text-[10px] tracking-[0.08em] px-3 py-1 rounded-full bg-[#101B30]/72 border border-[#D9B56D]/45 text-[#D9B56D] backdrop-blur-md">
              NRI MANDATE · USD 5M
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.08em] px-3 py-1 rounded-full bg-[#101B30]/72 border border-[#287BFF]/35 text-[#F3EFE7] backdrop-blur-md">
              5-YEAR HORIZON
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.08em] px-3 py-1 rounded-full bg-[#101B30]/72 border border-[#287BFF]/35 text-[#F3EFE7] backdrop-blur-md">
              INITIAL INTEREST: WPL
            </span>
          </div>
        }
      />

      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center px-6 sm:px-[56px] py-2">
        <div className="grid grid-cols-1 sm:grid-cols-[650px_1fr] gap-6 sm:gap-9 items-center">
          <div>
            <h2 className="font-display text-[30px] sm:text-[38px] font-semibold leading-[1.06] text-[#F3EFE7] mb-2.5 animate-fade-up">
              What if your next investment opportunity was an entire sporting ecosystem?
            </h2>
            <div
              className="text-[15.5px] font-normal text-[#D9B56D] tracking-[0.02em] mb-5 animate-fade-up"
              style={{ animationDelay: '90ms' }}
            >
              India is not simply watching sport. It is monetising attention.
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-5 animate-fade-up"
              style={{ animationDelay: '170ms' }}
            >
              <div className="px-[18px] py-[18px] rounded-[14px] bg-[#101B30]/68 border border-[#D9B56D]/25 backdrop-blur-lg shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#D9B56D] transition-all">
                <div className="font-mono-tech text-[30px] font-semibold text-[#D9B56D] leading-[1.1] mb-1.5">
                  ₹48,390 Cr
                </div>
                <div className="text-[13px] font-medium text-[#F3EFE7] leading-[1.3] mb-1">
                  IPL Media Rights
                </div>
                <div className="font-mono-tech text-[10px] text-[#A9B0BC] tracking-[0.06em]">
                  2023–2027 CYCLE · REPORTED
                </div>
              </div>

              <div className="px-[18px] py-[18px] rounded-[14px] bg-[#101B30]/68 border border-[#287BFF]/35 backdrop-blur-lg shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#287BFF] transition-all">
                <div className="font-mono-tech text-[30px] font-semibold text-[#287BFF] leading-[1.1] mb-1.5">
                  $20.6 Bn
                </div>
                <div className="text-[13px] font-medium text-[#F3EFE7] leading-[1.3] mb-1">
                  IPL Enterprise Valuation
                </div>
                <div className="font-mono-tech text-[10px] text-[#A9B0BC] tracking-[0.06em]">
                  BUSINESS ECOSYSTEM · REPORTED
                </div>
              </div>

              <div className="px-[18px] py-[18px] rounded-[14px] bg-[#101B30]/68 border border-[#D9B56D]/25 backdrop-blur-lg shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#D9B56D] transition-all">
                <div className="font-mono-tech text-[30px] font-semibold text-[#D9B56D] leading-[1.1] mb-1.5">
                  $4.3 Bn
                </div>
                <div className="text-[13px] font-medium text-[#F3EFE7] leading-[1.3] mb-1">
                  IPL Brand Valuation
                </div>
                <div className="font-mono-tech text-[10px] text-[#A9B0BC] tracking-[0.06em]">
                  GLOBAL ASSET BENCHMARK
                </div>
              </div>
            </div>

            <div
              className="px-5 py-4 rounded-[14px] bg-[#080A0F]/72 border border-[#F3EFE7]/12 backdrop-blur-md animate-fade-up"
              style={{ animationDelay: '250ms' }}
            >
              <div className="flex justify-between items-center mb-3">
                <div className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#A9B0BC]">
                  Seven Interconnected Commercial Revenue Engines
                </div>
                <span className="font-mono-tech text-[9.5px] text-[#D9B56D]/80">
                  Click engine for detail
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {REVENUE_ENGINES.map((engine) => {
                  const isSelected = selectedEngine === engine.name;
                  return (
                    <button
                      key={engine.name}
                      type="button"
                      onClick={() =>
                        setSelectedEngine(isSelected ? null : engine.name)
                      }
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] border text-[12.5px] transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#D9B56D]/20 border-[#D9B56D] text-[#F3EFE7]'
                          : 'bg-[#101B30]/80 border-[#287BFF]/25 text-[#F3EFE7] hover:border-[#D9B56D]/55'
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#D9B56D] shrink-0"
                        style={{ boxShadow: '0 0 8px #D9B56D' }}
                        aria-hidden="true"
                      />
                      {engine.name}
                    </button>
                  );
                })}
              </div>
              {activeEngine && (
                <div className="mt-2.5 pt-2 border-t border-[#F3EFE7]/10 text-[12px] text-[#A9B0BC] font-sans-body">
                  <span className="text-[#D9B56D] font-semibold mr-2">
                    {activeEngine.name}:
                  </span>
                  {activeEngine.detail}
                </div>
              )}
            </div>
          </div>

          <div
            className="p-6 rounded-[16px] bg-[#080A0F]/78 border border-[#D9B56D]/30 backdrop-blur-lg animate-fade-up"
            style={{ animationDelay: '310ms' }}
          >
            <div className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#D9B56D] mb-3">
              Investor Mandate Profile
            </div>
            <div className="divide-y divide-[#F3EFE7]/8 text-[13px]">
              <div className="flex justify-between py-[9px] gap-3">
                <span className="text-[#A9B0BC]">Investor Profile</span>
                <span className="text-[#F3EFE7] font-semibold text-right">
                  NRI High-Net-Worth Individual
                </span>
              </div>
              <div className="flex justify-between py-[9px] gap-3">
                <span className="text-[#A9B0BC]">Available Capital</span>
                <span className="text-[#D9B56D] font-mono-tech font-semibold text-right">
                  USD 5,000,000
                </span>
              </div>
              <div className="flex justify-between py-[9px] gap-3">
                <span className="text-[#A9B0BC]">Investment Horizon</span>
                <span className="text-[#F3EFE7] font-semibold text-right">
                  5 Years (Growth Focus)
                </span>
              </div>
              <div className="flex justify-between py-[9px] gap-3">
                <span className="text-[#A9B0BC]">Primary Objective</span>
                <span className="text-[#F3EFE7] font-semibold text-right">
                  Growth in Indian Sports
                </span>
              </div>
              <div className="flex justify-between py-[9px] gap-3">
                <span className="text-[#A9B0BC]">Initial Interest</span>
                <span className="text-[#F3EFE7] font-semibold text-right">
                  Women&apos;s Premier League (WPL)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SlideFooter
        leftContent={
          <div className="font-mono-tech text-[10px] text-[#A9B0BC] opacity-75">
            Source: Research Report Industry Figures (IPL 2023–2027 Media Rights &amp;
            2026 Valuation Benchmarks)
          </div>
        }
      />
    </div>
  );
};
