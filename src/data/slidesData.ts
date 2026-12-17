export interface SlideMeta {
  id: number;
  tag: string;
  title: string;
  shortTitle: string;
  section: string;
  summary: string;
  bgImage?: string;
  bgAlt?: string;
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
    summary:
      'Reframe Indian cricket into institutional-grade financial infrastructure for a USD 5M five-year NRI mandate.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDtvekxhzGcWRe-Rh6LlMQv2q2btFWdo0aJ1_VPZNeFcpi56VT-eVbk7QSmdznG746nvw68O8nlTfDJds17rwWyYutjUtN_paJumhiXjM1rb5Euug5DR0A53sAQXAfF9g3lXvV1nwg_NHT4-ywIh9SZ0W4nV2_kNP4JlR402UPgDi1xUrOuibNJlIynx5nlycToVbNDkoz71wl53eFZf0HYclh3Fy133-dKPmDcmlPwdJbsIFYcIcZybkk3Cps',
    bgAlt: 'Futuristic cricket stadium floating over Indian metropolis',
  },
  {
    id: 2,
    tag: 'Slide 02 / 12 · The Opportunity',
    title: "India's Sporting Ecosystem",
    shortTitle: 'The Opportunity',
    section: 'Ecosystem',
    summary:
      'Macro scale across IPL media rights, enterprise valuation, and seven commercial revenue engines.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDFsQF_b-0A_4f5rjLc6hKy7CPNeEcltLuwDUwo-KXKlZ0M0RrScDE4UscOZ08b6_b5PdWabEKcOXNBUy0MJxGl2SzZcYZsBbRaDRU6aALO4u7m_Xd_UzkqP4UDpkD1T9aDJp2zEc61CycPEYI5OaKsRxNzztMSXZuC4zO2gPUgzDhIKPTeM1Jznz6s8rYgu904AHN6unRWWh2ga1MkcIepsqoIgeSZ9eDAwXaLE9yKB0YY-n-YNAnUCEft_2pF',
    bgAlt: 'Futuristic 3D map of India sporting ecosystem',
  },
  {
    id: 3,
    tag: 'Slide 03 / 12 · League Evaluation',
    title: 'Four Leagues. Four Stories.',
    shortTitle: 'League Scorecard',
    section: 'Screening',
    summary:
      'Weighted evaluation across IPL, WPL, PKL, and ISL spanning commercial scale, growth, and exit depth.',
  },
  {
    id: 4,
    tag: 'Slide 04 / 12 · The First Reality Check',
    title: 'Reality Check: Accessibility',
    shortTitle: 'Accessibility Check',
    section: 'Reality Check',
    summary:
      'Comparing a USD 5M ticket size against billion-dollar franchise valuations and implied minority ownership.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCpPUVuE3D2L0r3Hv_SNd-j-d6vGem60kVhyisXv14F3NmvEP-figPp3ZFXCdlcTh9_bXsm-II-VOZvZDmN2F8k58aTLToeDAzISXG2OH8ZKXhKhX_Bv96MRMx4ehJgqCRbA4AgMUwbedMQSUyx41U3MLnYpVPeR82UBfWiOZw2Hyi4fL-ftoJzM28O22zOzQV1OjIz3kmAe9lu8Wazv8ZpBLGX6fIFE7IxkhvYAuDE0xKQQT_ZVlD4DQacI84',
    bgAlt: 'Billion-dollar cricket stadium inside transparent golden vault',
  },
  {
    id: 5,
    tag: 'Slide 05 / 12 · The WPL Paradox',
    title: 'The WPL Paradox',
    shortTitle: 'WPL Paradox',
    section: 'Reality Check',
    summary:
      'Strong viewership growth and break-even momentum contrasted with the lack of verified direct entry routes.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCOiOm3wgFEftbu7tuNHmhDctvVefGAQAVHvbZxo095gnJ99sHWS3sQUky7FUk3AXazzDTrRgpN44DDpT9OmCO4QOCuPhAVh8Xj8CKehWlcIF0zhQSaKyONWPh6SS5uT8q9OEip35qF7obfSfFhmGuAGNpCPay5suQPKkaLA4mkZv6UABO8eAfxKQY9vt-SEwHsTZKicR9bkUPctfqRpIhmCEhn2_-oN0X3JVCGlBDw2ZkxEzbmD84YK9cG2Q',
    bgAlt: "Packed women's cricket stadium behind partially closed investment gateway",
  },
  {
    id: 6,
    tag: 'Slide 06 / 12 · The Shortlist',
    title: 'The Shortlist: Three Companies',
    shortTitle: 'Company Shortlist',
    section: 'Selection',
    summary:
      'Objective weighted scorecard comparing Sun TV Network Ltd., Royal Challengers Sports, and RPSG Lucknow Super Giants.',
  },
  {
    id: 7,
    tag: 'Slide 07 / 12 · The Winner',
    title: 'The Winner: Sun TV Network',
    shortTitle: 'Sun TV Network',
    section: 'Selection',
    summary:
      'FY26 fundamentals, 51.1% EBITDA margin, 100% ownership of Sunrisers Hyderabad, and NRI PIS liquidity.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4bvRvQGwQe_lSJ0nL-dlBfNmbfEDBXlUUyexSdZ0ilJS7pmCs5ounbAy9yCVmP5RI193qAwNp6r-zaIFo8LWblZ5GZwu5uri8TcTgUMYCinG6xCjZKmjVljdETATr8YcuA9-HoaIW5bl40TBRPnAaBOZmBkrHyvJYsLecg8rMNnPjMYHLzXkLXlKl7RPDuPtW-Huf8jZybyxnIonQKT76rlIB1XTMBGU2GjV49oktIAHJ-_6oMhmkH9IMpQ',
    bgAlt: 'Cricket stadium morphing into financial tower',
  },
  {
    id: 8,
    tag: 'Slide 08 / 12 · The Investment Strategy',
    title: 'Investment Strategy: 70:30 Split',
    shortTitle: '70:30 Strategy',
    section: 'Strategy',
    summary:
      'USD 3.5M immediate deployment in Sun TV Network paired with a USD 1.5M conditional reserve through Dec 2027.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrAe13vRpCDX1PhTqMI2xnaJyc-j9ZO3Jkt-FUupclx4VilUvu0pCGv106rroKgHThs9wTcltyHzpF8L35aw2WGNw1tJQOHsrKktwDwI4At0Wv48vEwHxiwFMdHzXiGdYJ0Oba_Ynt_1gUl7cxSZeOVHjOAzHGKRWTCvbbYYu_pE_0ey8ZQMvjj69afnXgmj9t6B9yfrFkjC0gsFI03pjRwOVGkaskJVZWon1bVnlRHs8em-LzYOpulsyoM71g',
    bgAlt: 'Glass vault splitting USD 5 million into golden and electric-blue pathways',
  },
  {
    id: 9,
    tag: 'Slide 09 / 12 · Five-Year Projections',
    title: 'Five-Year Financial Scenarios',
    shortTitle: '5-Year Scenarios',
    section: 'Financials',
    summary:
      'Conservative, Base, and Optimistic 5-year USD net outcome models incorporating FX and tax assumptions.',
  },
  {
    id: 10,
    tag: 'Slide 10 / 12 · Risk & Mitigation',
    title: 'Investor Objections & Risks',
    shortTitle: 'Risk Control',
    section: 'Governance',
    summary:
      'Media-rights renewal, minority exit protection, valuation discipline, BCCI/FEMA compliance, and FX mitigation.',
  },
  {
    id: 11,
    tag: 'Slide 11 / 12 · The Investment Ask',
    title: 'The Investment Proposal',
    shortTitle: 'The Proposal',
    section: 'Decision',
    summary:
      'Final USD 5.0M mandate allocation across Accessibility, Discipline, Flexibility, and repatriable exit routes.',
  },
  {
    id: 12,
    tag: 'Slide 12 / 12 · The Next Move Is Yours',
    title: 'Thank You · The Next Move',
    shortTitle: 'Closing',
    section: 'Closing',
    summary:
      'Closing executive summary for Group 7, Section B, IIM Rohtak.',
    bgImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCsj87gmF4SMF6QJs245uXh_y1TJCozGC-sBbJEUguPvnOXINEAnAq3nOUzSKh2inR3260rqWCHisueFP2nZu7HpQaNVk7MLQNphU9b5B4P0AXn8jHf9KnSuXvgscBJllwzgAy8c52wxH7HKXCjINYOwJlS8L05DyxUQqwHzujIj9McIVcH4RZdBNwDbBhtsKPBpGpA7-KqgVyXFtuin20QZcxT-JMyWwF6kLpBMaxM0-FdqLij4sJvZE6G1vbE2LAr',
    bgAlt: 'Fully illuminated futuristic stadium with golden investment pathway',
  },
];
