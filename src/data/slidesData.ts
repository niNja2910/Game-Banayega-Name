export interface PresenterNotes {
  scriptLabel: string;
  script: string;
  objectiveLabel: string;
  objective: string;
  reactionLabel: string;
  reaction: string;
}

export interface SlideMeta {
  id: number;
  tag: string;
  title: string;
  shortTitle: string;
  section: string;
  bgImage?: string;
  bgAlt?: string;
  notes: PresenterNotes;
}

export const TEAM_MEMBERS = [
  { name: 'Keshav Sahu', id: 'IPM05035' },
  { name: 'Ninad Deshpande', id: 'PGP17059' },
  { name: 'Rahul Sinha', id: 'PGP17070' },
  { name: 'Ritika Gupta', id: 'PGP17093' },
  { name: 'Shambhavi Gupta', id: 'PGP17094' },
  { name: 'Yashwant Kumar', id: 'PGP17259' },
];

export const REVENUE_ENGINES = [
  {
    name: 'Media Rights',
    detail: 'Multi-year central broadcast & digital rights auctions forming the core revenue floor.',
  },
  {
    name: 'Broadcasting',
    detail: 'Linear and OTT distribution scale reaching 500M+ viewers across languages.',
  },
  {
    name: 'Sponsorships',
    detail: 'Central title, league, and franchise jersey partners across consumer sectors.',
  },
  {
    name: 'Advertising',
    detail: 'High-impact live sports ad inventory commanding premium CPMs.',
  },
  {
    name: 'Franchise Revenues',
    detail: 'Central revenue pool distribution combined with local commercial rights.',
  },
  {
    name: 'Digital Viewership',
    detail: 'Rapidly expanding mobile-first engagement unlocking younger demographics.',
  },
  {
    name: 'Merchandise & Partnerships',
    detail: 'Year-round brand licensing, stadium hospitality, and fan-club ecosystems.',
  },
];

export interface LeagueData {
  key: 'IPL' | 'WPL' | 'PKL' | 'ISL';
  name: string;
  badge?: string;
  badgeTone?: 'gold' | 'blue';
  score: string;
  percent: number;
  note: string;
  tier: 'leader' | 'challenger' | 'standard';
}

export const LEAGUES: LeagueData[] = [
  {
    key: 'IPL',
    name: 'IPL',
    badge: 'Commercial Leader',
    badgeTone: 'gold',
    score: '6.95',
    percent: 69.5,
    note: 'Unmatched commercial scale (10/10), sustainability (9/10) & exit depth.',
    tier: 'leader',
  },
  {
    key: 'WPL',
    name: 'WPL',
    badge: 'Growth Challenger',
    badgeTone: 'blue',
    score: '4.75',
    percent: 47.5,
    note: 'Exceptional historical (9/10) & future growth (8/10), but accessibility (2/10) lags.',
    tier: 'challenger',
  },
  {
    key: 'PKL',
    name: 'PKL',
    score: '4.00',
    percent: 40,
    note: 'Moderate growth & valuation, constrained commercial scale and exit liquidity.',
    tier: 'standard',
  },
  {
    key: 'ISL',
    name: 'ISL',
    score: '3.80',
    percent: 38,
    note: 'Accessible entry, but lowest financial sustainability (2/10) & risk-exit profile.',
    tier: 'standard',
  },
];

export const LEAGUE_SCORECARD_ROWS = [
  { criteria: 'Commercial scale', IPL: '10', WPL: '3', PKL: '4', ISL: '3' },
  { criteria: 'Historical growth', IPL: '9', WPL: '9', PKL: '6', ISL: '4' },
  { criteria: 'Future growth', IPL: '7', WPL: '8', PKL: '4', ISL: '4' },
  { criteria: 'Financial sustainability', IPL: '9', WPL: '4', PKL: '3', ISL: '2' },
  { criteria: 'Accessibility', IPL: '5', WPL: '2', PKL: '3', ISL: '5' },
  { criteria: 'Valuation', IPL: '4', WPL: '5', PKL: '6', ISL: '6' },
  { criteria: 'Risk and exit', IPL: '7', WPL: '4', PKL: '3', ISL: '2' },
];

export interface CompanyCandidate {
  key: 'sun' | 'rcb' | 'lsg';
  name: string;
  shortName: string;
  score: string;
  owner: string;
  description: string;
  winner?: boolean;
}

export const COMPANY_CANDIDATES: CompanyCandidate[] = [
  {
    key: 'sun',
    name: 'Sun TV Network Ltd.',
    shortName: 'Sun TV',
    score: '7.85',
    owner: 'OWNS: SUNRISERS HYDERABAD · CLEAR WINNER',
    description:
      'Listed, financially established and immediately accessible with exchange-based liquidity.',
    winner: true,
  },
  {
    key: 'rcb',
    name: 'Royal Challengers Sports Pvt Ltd.',
    shortName: 'RCB',
    score: '5.30',
    owner: 'OWNS: RCB (IPL & WPL)',
    description:
      'Strong growth potential, but expensive (USD 1.78B) and without a verified entry route.',
  },
  {
    key: 'lsg',
    name: 'Lucknow Super Giants (RPSG)',
    shortName: 'LSG',
    score: '4.95',
    owner: 'OWNS: LUCKNOW SUPER GIANTS',
    description:
      'Potential minority opportunity, but valuation and transaction certainty remain concerns.',
  },
];

export const COMPANY_SCORECARD_ROWS = [
  { criteria: 'Financial strength', sun: '9', rcb: '6', lsg: '4' },
  { criteria: 'Future growth', sun: '6', rcb: '8', lsg: '6' },
  { criteria: 'Valuation', sun: '8', rcb: '3', lsg: '4' },
  { criteria: 'Accessibility', sun: '10', rcb: '3', lsg: '5' },
  { criteria: 'Five-year returns', sun: '7', rcb: '5', lsg: '5' },
  { criteria: 'Governance', sun: '7', rcb: '8', lsg: '6' },
  { criteria: 'Risk and exit', sun: '8', rcb: '5', lsg: '5' },
];

export type ScenarioKey = 'conservative' | 'base' | 'optimistic';

export interface ScenarioData {
  key: ScenarioKey;
  label: string;
  proceeds: string;
  roi: string;
  cagr: string;
  moic: string;
  irr: string;
}

export const SCENARIOS: Record<ScenarioKey, ScenarioData> = {
  conservative: {
    key: 'conservative',
    label: 'Conservative',
    proceeds: '$5.16M',
    roi: '3.2%',
    cagr: '0.6%',
    moic: '1.03x',
    irr: '0.7%',
  },
  base: {
    key: 'base',
    label: 'Base',
    proceeds: '$6.77M',
    roi: '35.5%',
    cagr: '6.3%',
    moic: '1.35x',
    irr: '6.5%',
  },
  optimistic: {
    key: 'optimistic',
    label: 'Optimistic',
    proceeds: '$8.53M',
    roi: '70.6%',
    cagr: '11.3%',
    moic: '1.71x',
    irr: '11.6%',
  },
};

export const SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    tag: 'Slide 01 / 12 · The Opening',
    title: 'The Game Beyond The Game',
    shortTitle: 'The Opening',
    section: 'Mandate',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDtvekxhzGcWRe-Rh6LlMQv2q2btFWdo0aJ1_VPZNeFcpi56VT-eVbk7QSmdznG746nvw68O8nlTfDJds17rwWyYutjUtN_paJumhiXjM1rb5Euug5DR0A53sAQXAfF9g3lXvV1nwg_NHT4-ywIh9SZ0W4nV2_kNP4JlR402UPgDi1xUrOuibNJlIynx5nlycToVbNDkoz71wl53eFZf0HYclh3Fy133-dKPmDcmlPwdJbsIFYcIcZybkk3Cps',
    bgAlt: 'Futuristic cricket stadium floating over Indian metropolis',
    notes: {
      scriptLabel: 'Opening Speaker Script',
      script:
        '"We all know the excitement of a cricket match. [PAUSE — 2s] The roar of eighty thousand people, the tension of the final over. But what if we told you that the real opportunity lies beyond the boundary ropes? Tonight, we are not here to talk about sport as entertainment. We are here to talk about how USD 5 million of your capital can participate in India\'s most resilient attention economy over the next five years."',
      objectiveLabel: 'Communication Objective (Pathos + Ethos)',
      objective:
        'Immediately reframe cricket from emotional spectacle into institutional-grade financial infrastructure, establishing authority and command of the room.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Intrigue and heightened focus: the NRI investor recognises this is a disciplined capital allocation pitch, not a fan presentation.',
    },
  },
  {
    id: 2,
    tag: 'Slide 02 / 12 · The Opportunity',
    title: "India's Sporting Ecosystem",
    shortTitle: 'The Opportunity',
    section: 'Ecosystem',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDFsQF_b-0A_4f5rjLc6hKy7CPNeEcltLuwDUwo-KXKlZ0M0RrScDE4UscOZ08b6_b5PdWabEKcOXNBUy0MJxGl2SzZcYZsBbRaDRU6aALO4u7m_Xd_UzkqP4UDpkD1T9aDJp2zEc61CycPEYI5OaKsRxNzztMSXZuC4zO2gPUgzDhIKPTeM1Jznz6s8rYgu904AHN6unRWWh2ga1MkcIepsqoIgeSZ9eDAwXaLE9yKB0YY-n-YNAnUCEft_2pF',
    bgAlt: 'Futuristic 3D map of India sporting ecosystem',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"You came to us with a clear mandate: USD 5 million, a five-year horizon, and an initial fascination with the Women\'s Premier League. Before we look at a single team, look at the macro engine beneath it. [PAUSE] Forty-eight thousand three hundred and ninety crore rupees in IPL media rights alone. A twenty-point-six-billion-dollar enterprise ecosystem. India is no longer simply watching sport—it is systematically monetising attention across seven interconnected channels."',
      objectiveLabel: 'Communication Objective (Logos + Pathos)',
      objective:
        'Validate the investor\'s instinct ("Why India? Why sports? Why now?") with undeniable institutional scale while anchoring their exact USD 5M / 5-year mandate.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Confidence that the advisory team understands their mandate and sees Indian sports as a serious, multi-billion-dollar commercial asset class.',
    },
  },
  {
    id: 3,
    tag: 'Slide 03 / 12 · League Evaluation',
    title: 'Four Leagues. Four Stories.',
    shortTitle: 'League Scorecard',
    section: 'Screening',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"We evaluated the ecosystem before evaluating the investment. Across seven institutional criteria—from commercial scale to exit liquidity—four leagues tell four very different stories. [PAUSE] IPL dominates at 6.95 out of 10. And look closely at WPL, your initial area of interest: it scores 9 on historical growth and 8 on future growth. The momentum is real. But notice its accessibility score: 2 out of 10. That tension is where disciplined investing begins."',
      objectiveLabel: 'Communication Objective (Logos)',
      objective:
        'Demonstrate analytical rigour by comparing all four major Indian leagues objectively, showing why IPL leads commercially while WPL shows high growth but low accessibility.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        "Trust in the team's structured screening process; curiosity about why WPL's accessibility score is so low.",
    },
  },
  {
    id: 4,
    tag: 'Slide 04 / 12 · The First Reality Check',
    title: 'Reality Check: Accessibility',
    shortTitle: 'Accessibility Check',
    section: 'Reality Check',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCpPUVuE3D2L0r3Hv_SNd-j-d6vGem60kVhyisXv14F3NmvEP-figPp3ZFXCdlcTh9_bXsm-II-VOZvZDmN2F8k58aTLToeDAzISXG2OH8ZKXhKhX_Bv96MRMx4ehJgqCRbA4AgMUwbedMQSUyx41U3MLnYpVPeR82UBfWiOZw2Hyi4fL-ftoJzM28O22zOzQV1OjIz3kmAe9lu8Wazv8ZpBLGX6fIFE7IxkhvYAuDE0xKQQT_ZVlD4DQacI84',
    bgAlt: 'Billion-dollar cricket stadium inside transparent golden vault',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"Here is our first reality check. At reported 2026 transaction valuations, RCB stands at 1.78 billion dollars and Rajasthan Royals at 1.65 billion. [PAUSE] What does 5 million dollars buy inside that vault? Zero-point-two-eight percent of RCB. Even half a percent requires 8.9 million dollars. An attractive asset is not necessarily an accessible asset. We must distinguish between wanting to own a franchise and having a commercially sensible route to acquire it."',
      objectiveLabel: 'Communication Objective (Ethos + Logos)',
      objective:
        'Deliver a dramatic, honest reality check on ticket size vs. billion-dollar franchise valuations, protecting the investor from chasing illiquid trophy stakes.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Sober appreciation of the scale mismatch and respect for the team\'s candour in saying "no" to trophy-chasing.',
    },
  },
  {
    id: 5,
    tag: 'Slide 05 / 12 · The WPL Paradox',
    title: 'The WPL Paradox',
    shortTitle: 'WPL Paradox',
    section: 'Reality Check',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCOiOm3wgFEftbu7tuNHmhDctvVefGAQAVHvbZxo095gnJ99sHWS3sQUky7FUk3AXazzDTrRgpN44DDpT9OmCO4QOCuPhAVh8Xj8CKehWlcIF0zhQSaKyONWPh6SS5uT8q9OEip35qF7obfSfFhmGuAGNpCPay5suQPKkaLA4mkZv6UABO8eAfxKQY9vt-SEwHsTZKicR9bkUPctfqRpIhmCEhn2_-oN0X3JVCGlBDw2ZkxEzbmD84YK9cG2Q',
    bgAlt: "Packed women's cricket stadium behind partially closed investment gateway",
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"You specifically asked about the Women\'s Premier League—and your instinct is spot on. Thirty-four point five billion viewing minutes in 2026, up 11 percent, with all five franchises approaching break-even. [PAUSE] So why aren\'t we recommending a direct WPL cheque today? Because there is no verified minority stake on the table, and no confirmed expansion plan yet. We do not reject WPL because it lacks potential; we wait because potential without an entry route or exit is speculation."',
      objectiveLabel: 'Communication Objective (Ethos)',
      objective:
        'Address the investor\'s initial WPL interest directly ("Why not WPL directly?") with analytical maturity and zero defensiveness.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Deep respect: the investor feels heard, sees their thesis validated, and trusts our discipline in not forcing an unverified private deal.',
    },
  },
  {
    id: 6,
    tag: 'Slide 06 / 12 · The Shortlist',
    title: 'The Shortlist: Three Companies',
    shortTitle: 'Company Shortlist',
    section: 'Selection',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"Once we narrowed our focus to franchise-owning vehicles, three companies entered our screening chamber: Sun TV Network, Royal Challengers Sports, and RPSG\'s Lucknow Super Giants. [PAUSE] On pure brand glamour, RCB wins the room. On investability—valuation, governance, accessibility, and risk-adjusted exit—Sun TV scores 7.85 against 5.30 and 4.95. Notice the accessibility score: 10 out of 10. That changes everything for an NRI investor."',
      objectiveLabel: 'Communication Objective (Logos)',
      objective:
        'Pivot the investor from glamorous private teams to a liquid, transparent listed vehicle using objective weighted scoring.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Clear recognition of why Sun TV wins on investability, even if RCB remains an aspirational secondary target.',
    },
  },
  {
    id: 7,
    tag: 'Slide 07 / 12 · The Winner',
    title: 'The Winner: Sun TV Network',
    shortTitle: 'Sun TV Network',
    section: 'Selection',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4bvRvQGwQe_lSJ0nL-dlBfNmbfEDBXlUUyexSdZ0ilJS7pmCs5ounbAy9yCVmP5RI193qAwNp6r-zaIFo8LWblZ5GZwu5uri8TcTgUMYCinG6xCjZKmjVljdETATr8YcuA9-HoaIW5bl40TBRPnAaBOZmBkrHyvJYsLecg8rMNnPjMYHLzXkLXlKl7RPDuPtW-Huf8jZybyxnIonQKT76rlIB1XTMBGU2GjV49oktIAHJ-_6oMhmkH9IMpQ',
    bgAlt: 'Cricket stadium morphing into financial tower',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"Why Sun TV Network? Because we are not asking you to acquire an expensive standalone franchise. We are proposing exposure through an established listed business. [PAUSE] Look at the engine: 4,334.82 crore rupees in FY26 revenue, a 51.1 percent EBITDA margin, and 662.12 crore rupees in cricket franchise income from full ownership of Sunrisers Hyderabad—all trading at 15.5 times forward earnings, with exchange liquidity and a clear NRI PIS route."',
      objectiveLabel: 'Communication Objective (Ethos + Logos)',
      objective:
        'Answer "Why Sun TV?" with institutional financial fundamentals that contrast sharply with opaque private franchise valuations.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Relief and confidence—seeing a real, profitable, liquid business rather than a speculative sports bet.',
    },
  },
  {
    id: 8,
    tag: 'Slide 08 / 12 · The Investment Strategy',
    title: 'Investment Strategy: 70:30 Split',
    shortTitle: '70:30 Strategy',
    section: 'Strategy',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrAe13vRpCDX1PhTqMI2xnaJyc-j9ZO3Jkt-FUupclx4VilUvu0pCGv106rroKgHThs9wTcltyHzpF8L35aw2WGNw1tJQOHsrKktwDwI4At0Wv48vEwHxiwFMdHzXiGdYJ0Oba_Ynt_1gUl7cxSZeOVHjOAzHGKRWTCvbbYYu_pE_0ey8ZQMvjj69afnXgmj9t6B9yfrFkjC0gsFI03pjRwOVGkaskJVZWon1bVnlRHs8em-LzYOpulsyoM71g',
    bgAlt: 'Glass vault splitting USD 5 million into golden and electric-blue pathways',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"So how do we deploy your 5 million dollars? With a disciplined 70-30 architecture. [PAUSE] Seventy percent—3.5 million dollars—goes immediately into Sun TV Network for core, liquid exposure. The remaining 30 percent—1.5 million dollars—sits in a conditional reserve targeting a negotiated minority stake with IPL and WPL exposure, with RCB\'s operating company as our preferred target. It is released ONLY if four strict conditions are met by 31 December 2027. If not, it automatically redirects into Sun TV."',
      objectiveLabel: 'Communication Objective (Logos + Ethos)',
      objective:
        'Show how the investor gets both immediate certainty (70% Sun TV) and disciplined optionality on WPL/RCB upside (30% conditional reserve).',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Excitement at the strategic elegance—capturing upside without compromising governance, price discipline, or liquidity.',
    },
  },
  {
    id: 9,
    tag: 'Slide 09 / 12 · Five-Year Projections',
    title: 'Five-Year Financial Scenarios',
    shortTitle: '5-Year Scenarios',
    section: 'Financials',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"What could your capital become over five years? Let\'s be completely transparent. Under a 100 percent Sun TV deployment model—after accounting for taxes, transaction expenses, dividends, and a 3 percent annual rupee depreciation—our base case projects USD 5 million growing to USD 6.77 million, a 1.35x multiple and a 6.5 percent USD IRR. [PAUSE] These are modelled projections, not guarantees, and our proposed 70-30 blended portfolio will require separate modelling once the reserve is resolved."',
      objectiveLabel: 'Communication Objective (Ethos + Logos)',
      objective:
        'Answer "What are my returns?" with institutional candour—highlighting realistic USD-adjusted returns and explicit disclosures.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'High trust: the investor sees conservative FX assumptions (3% INR depreciation) and honest distinction between 100% Sun TV and 70:30 blended returns.',
    },
  },
  {
    id: 10,
    tag: 'Slide 10 / 12 · Risk & Mitigation',
    title: 'Investor Objections & Risks',
    shortTitle: 'Risk Control',
    section: 'Governance',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"Every serious investor asks: what can go wrong? [PAUSE] Two risks sit at the top of our control room. First, media-rights repricing after 2027—we mitigate that by refusing to overpay for aggressive growth assumptions. Second, getting trapped as an illiquid minority shareholder in a private team—which is precisely why 70 percent stays in listed Sun TV, and why the 30 percent reserve requires tag-along and exit rights before a single dollar moves."',
      objectiveLabel: 'Communication Objective (Ethos)',
      objective:
        'Pre-emptively answer "What can go wrong?" with calm, institutional authority rather than defensiveness.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Reassurance that downside protection, FX, regulatory compliance, and exit rights are already engineered into the mandate.',
    },
  },
  {
    id: 11,
    tag: 'Slide 11 / 12 · The Investment Ask',
    title: 'The Investment Proposal',
    shortTitle: 'The Proposal',
    section: 'Decision',
    notes: {
      scriptLabel: 'Presenter Script',
      script:
        '"Why should you say yes to this mandate? Three words: Accessibility, Discipline, Flexibility. You enter via Sun TV\'s repatriable NRI PIS route with clear exchange-based exit, while holding a 1.5-million-dollar conditional option on franchise expansion. [PAUSE] We are not asking you to invest in the excitement of a cricket season. We are inviting you to participate in the business infrastructure that makes that excitement commercially valuable."',
      objectiveLabel: 'Communication Objective (Ethos + Logos + Pathos)',
      objective:
        'Deliver the actual investment ask—answering "How will I exit?" and unifying all three rhetorical pillars into one decisive recommendation.',
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'Readiness to engage: the investor has a clear, actionable, compliant path to commit capital.',
    },
  },
  {
    id: 12,
    tag: 'Slide 12 / 12 · The Next Move Is Yours',
    title: 'Thank You · The Next Move',
    shortTitle: 'Closing',
    section: 'Closing',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCsj87gmF4SMF6QJs245uXh_y1TJCozGC-sBbJEUguPvnOXINEAnAq3nOUzSKh2inR3260rqWCHisueFP2nZu7HpQaNVk7MLQNphU9b5B4P0AXn8jHf9KnSuXvgscBJllwzgAy8c52wxH7HKXCjINYOwJlS8L05DyxUQqwHzujIj9McIVcH4RZdBNwDbBhtsKPBpGpA7-KqgVyXFtuin20QZcxT-JMyWwF6kLpBMaxM0-FdqLij4sJvZE6G1vbE2LAr',
    bgAlt: 'Fully illuminated futuristic stadium with golden investment pathway',
    notes: {
      scriptLabel: 'Final Speaker Statement',
      script:
        '"Great investments are not made by chasing the biggest opportunities. [PAUSE] They are made by identifying the right opportunities, entering at the right price and knowing when to wait. We look forward to taking this journey with you."',
      objectiveLabel: 'Communication Objective (Pathos + Ethos)',
      objective:
        "Deliver narrative closure—returning visually to Slide 1's stadium, now fully illuminated with a golden pathway toward the investor.",
      reactionLabel: 'Intended Investor Reaction',
      reaction:
        'A lasting sense of clarity, partnership, and confidence to initiate the formal NRI PIS & legal diligence process.',
    },
  },
];
