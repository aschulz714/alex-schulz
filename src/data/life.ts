/**
 * The life timeline. It is the one telling of each stop on the Story page; the prose below it
 * covers only what the cards do not. Year labels are only given where the source states them.
 * Undated entries carry a short era label instead of a year so nothing is invented.
 */
export type LifeCategory = 'origin' | 'entertainment' | 'finance' | 'geospatial' | 'build';

export interface LifeEntry {
  /** A year like "2017", or a short era label like "Summers" when the source gives no year. */
  when: string;
  title: string;
  body: string;
  place: string;
  category: LifeCategory;
  /** Optional link into the site (a project or an analysis piece). */
  href?: string;
}

export const categoryLabel: Record<LifeCategory, string> = {
  origin: 'Origin',
  entertainment: 'Entertainment',
  finance: 'Finance',
  geospatial: 'Geospatial',
  build: 'Build',
};

export const life: LifeEntry[] = [
  {
    when: 'Origin',
    title: 'Honolulu to Everett',
    body: 'Born in Honolulu and raised in Everett, Washington.',
    place: 'Honolulu → Everett, WA',
    category: 'origin',
  },
  {
    when: 'Summers',
    title: 'Summers backstage',
    body: 'Childhood summers in Hawaii around my uncle\'s backstage catering business on Oahu, which cooked for touring acts for more than thirty years.',
    place: 'Oahu, HI',
    category: 'entertainment',
  },
  {
    when: 'Everett High',
    title: 'Valedictorian',
    body: 'Graduated first in my class at Everett High School.',
    place: 'Everett, WA',
    category: 'origin',
  },
  {
    when: 'Trinity',
    title: 'The detour',
    body: 'Two years at Trinity University in San Antonio, then a detour into work before finishing my degree at Washington State.',
    place: 'San Antonio, TX',
    category: 'origin',
  },
  {
    when: '2011',
    title: 'APEC, and The Amazing Race',
    body: 'Setting up umbrellas for Secret Service perimeter positions at the 2011 APEC meeting for Showcall USA. On another Hawaii stay, production assistant and driver for host Phil Keoghan on the season 20 finale of The Amazing Race.',
    place: 'Honolulu, HI',
    category: 'entertainment',
  },
  {
    when: '2014',
    title: '7 Minutes',
    body: 'First IMDb credit: production accounting on a crime thriller directed by Jay Martin.',
    place: 'Washington',
    category: 'entertainment',
  },
  {
    when: '2015',
    title: 'WSU, summa cum laude',
    body: 'BA in Accounting at Washington State. Delta Sigma Pi Scholarship Key for the highest cumulative GPA across all of business and economics. I wanted to minor in Geospatial Analysis, but the labs overlapped with the core accounting courses. In spring 2014, one of thirteen students chosen for Cougs on Wall Street, a trip to the Quinnipiac GAME Forum in New York. The CPA license followed.',
    place: 'Pullman, WA',
    category: 'finance',
  },
  {
    when: '2015',
    title: 'Twin Peaks: The Return',
    body: 'Production accounting across ten episodes of David Lynch\'s limited-series revival, filmed September to October 2015 on the Washington state production team. My second IMDb credit.',
    place: 'Bellevue, WA',
    category: 'entertainment',
  },
  {
    when: '2017',
    title: 'Vulcan Inc.',
    body: 'Real-estate finance inside Paul Allen\'s family office: monthly loan draws, portfolio variance analysis across eight projects, capital planning.',
    place: 'Seattle, WA',
    category: 'finance',
  },
  {
    when: '2018',
    title: 'North Kai Capital',
    body: 'After reading the Value Investing Congress thesis on Jack in the Box, built an equity-index concept around publicly traded franchise companies and worked with EQM Indexes in San Diego to refine the methodology and launch it as a licensable index.',
    place: 'Seattle, WA',
    category: 'finance',
  },
  {
    when: '2019',
    title: 'Pillar Properties',
    body: 'Sole accountant on construction draws for fifteen-plus multimillion-dollar Seattle development projects: job costs, lender draws, equity partners. Before that, fund accounting at ALPS Fund Services.',
    place: 'Seattle, WA',
    category: 'finance',
  },
  {
    when: '2021',
    title: 'Digital Mapping, University of Kentucky',
    body: 'A graduate certificate through New Maps Plus, remote, at night, while working full-time in development accounting. 4.0, and first contact with HTML, CSS, JavaScript, Git, QGIS, Leaflet, and Mapbox.',
    place: 'Remote from WA',
    category: 'geospatial',
  },
  {
    when: '2022',
    title: 'MS Geospatial Intelligence, Maryland',
    body: 'USGIF-accredited, one of 23 such programs in the country. Remote, 4.0. The capstone became the WA Rail-Served Properties map.',
    place: 'Remote from WA',
    category: 'geospatial',
    href: '/work/wa-rail-properties',
  },
  {
    when: '2023',
    title: 'Spaceflight / Firefly Aerospace',
    body: 'Senior accountant for a launch-services company: month-end close, Washington use-tax compliance, and documenting the D365 ERP.',
    place: 'Bellevue, WA',
    category: 'finance',
  },
  {
    when: '2024',
    title: 'Hodego and Item2',
    body: 'Co-founded Hodego and shipped its marketplace MVP on AWS with a three-developer team. Started Item2, the SEC-filings-to-facilities asset graph.',
    place: 'Lake Stevens, WA',
    category: 'build',
    href: '/work/item2',
  },
  {
    when: '2025',
    title: 'Consulting, then a marketplace',
    body: 'Cash-flow modeling for a private trust holding a self-storage portfolio; then a state and local tax (SALT) contract at a marketplace company, followed by its revenue accounting.',
    place: 'Remote from WA',
    category: 'finance',
  },
  {
    when: '2026',
    title: 'Senior Accountant, Revenue',
    body: 'Senior Accountant, Revenue, at a marketplace company: on contract from July 2025, full-time since April 2026. I lead the monthly AI sessions for the accounting and finance team and presented my method at a company-wide AI session in November 2026. The close cockpit on this site was built in this role.',
    place: 'Remote from WA',
    category: 'finance',
    href: '/work/close-automation',
  },
  {
    when: '2026',
    title: 'National parcel coverage',
    body: 'Documented how to get property-owner records for each of the 3,221 US counties and county-equivalents, then built a 143.9-million-parcel database from free public sources. AI agents did the searching and most of the code; I checked every source with a live query before trusting it.',
    place: 'Lake Stevens, WA',
    category: 'geospatial',
    href: '/work/national-parcel-coverage',
  },
];
