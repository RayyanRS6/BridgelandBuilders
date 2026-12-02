// Accessibility renovations — content for /services/accessibility-renovations (rendered by src/pages/ProjectPage.jsx).
// Registry entry (path, labels, status, estimator, form type): src/data/services.js.
//
// Scope is owner-confirmed: on 2026-11-30 the owner confirmed grab bars,
// walk-in showers and ramps. The easier-use fixtures (comfort-height toilet,
// lever taps, low-threshold shower) are the ones the bathroom page already
// offers. Don't add other accessibility work (stair lifts, door widening,
// elevators, kitchens) until the owner confirms it.
//
// No intro, gallery or testimonial: there are no real job photos or reviews
// for this service yet, and stock photos are never shown as our work.
// The tax credit and the provincial program in `local` and `faqs` were checked
// on their official pages on 2026-12-02 (CRA line 31285 page for tax year
// 2025; the Province's seniors housing page). The CRA page still allows the
// same expense under the medical expense credit, while Budget 2025 proposes
// ending that from 2026, so the page says nothing about combining the two.
// Ramp design rules and ramp permits are not stated: the City page on ramps
// is a legacy page that predates the 2024 codes, so permits are confirmed
// case by case. Owner sign-off (ownerSignoff) is still to be added.

import { EXPERIENCE_YEARS, PROJECT_COUNT, REPLY_TIME } from '../facts.js';
import { NEARBY_AREAS_TEXT } from '../areas.js';

const CHECKED = '2026-12-02';
// The City page is the one the bathroom page cites, checked on that date.
const CITY_CHECKED = '2026-10-13';

export default {
  slug: 'accessibility-renovations',
  // Used in running text ("Let’s talk about your …", "before booking a …").
  breadcrumb: 'Accessibility Renovation',
  badge: 'Grab Bars · Walk-In Showers · Ramps',
  title: 'ACCESSIBILITY RENOVATIONS',
  titleHighlight: 'IN WINNIPEG',
  subtitle:
    'We install grab bars, walk-in showers and entrance ramps in Winnipeg homes, so getting in, moving around and using the bathroom stay safe as needs change. Every job starts with a free on-site visit and a free written quote.',
  heroPoints: ['Free on-site visit', 'Free written quote', 'Permits coordinated when needed'],

  stats: [
    { num: String(EXPERIENCE_YEARS), unit: '+', label: 'Years of combined experience' },
    { num: String(PROJECT_COUNT), unit: '+', label: 'Projects completed' },
    { num: '$0', unit: '', label: 'On-site visit & written quote' },
    { num: '1', unit: 'day', label: `Reply within ${REPLY_TIME}` },
  ],

  intro: null,

  includes: {
    tag: 'What’s Included',
    title: 'What does an accessibility renovation include?',
    desc: 'It adds what makes the home safer and easier to use: grab bars anchored into solid blocking, a walk-in shower with a low entry where the floor allows, or an entrance ramp. We start by looking at the entrance, the bathroom and where support is needed, and we coordinate any permit the work needs.',
    items: [
      { num: '01', title: 'On-Site Assessment', text: 'We walk the route from the door to the bathroom with you and note where a step, a tub edge or a missing handhold gets in the way.' },
      { num: '02', title: 'Grab Bars', text: 'Grab bars placed where they help, by the toilet, in the shower and at the tub, and anchored into blocking or framing rather than drywall alone.' },
      { num: '03', title: 'Walk-In Showers', text: 'A tub alcove converted to a walk-in shower, or a new shower with a low or curbless entry where the floor structure allows it, waterproofed under the tile.' },
      { num: '04', title: 'Entrance Ramps', text: 'A ramp planned around your doorway, the space in front of it and who will use it, with the slope, landings and handrails worked out before building.' },
      { num: '05', title: 'Easier-Use Fixtures', text: 'A comfort-height toilet and lever taps, added on their own or as part of a [bathroom renovation](/services/bathroom-renovations).' },
      { num: '06', title: 'Permits & Clean-up', text: 'Any building, plumbing or electrical permit coordinated before work starts, and the work area cleaned up at the end of each day.' },
    ],
  },

  typesTag: 'Project Types',
  typesTitle: 'Which accessibility changes do we make?',
  typesDesc:
    'Most projects are one or two focused changes that let someone keep living safely at home, often called aging in place. Others are part of a larger bathroom renovation, when the walls and floor are already open. If you’re not sure what will help most, describe the day-to-day difficulty at the on-site visit and we’ll suggest options.',
  types: [
    { title: 'Grab Bar Installation', text: 'Bars by the toilet, in the shower and beside the tub, fixed into solid backing so they can take a person’s weight.' },
    { title: 'Tub-to-Shower Conversion', text: 'A walk-in shower built where the tub was, where the drain and the space allow. If it’s the home’s only tub, think about whether anyone still needs one.' },
    { title: 'Low-Threshold & Curbless Showers', text: 'A shower entry that is easier to step or roll into. A curbless floor needs the slope built into the floor, so we check the floor structure first.' },
    { title: 'Wheelchair & Entrance Ramps', text: 'A ramp to the front, side or back door, sized for the entrance and the space in front of it, with handrails where needed.' },
    { title: 'Bathroom Safety Updates', text: 'A comfort-height toilet, lever taps and grab bars added together in an existing bathroom, without rebuilding the whole room.' },
    { title: 'Blocking for Later', text: 'During any [bathroom renovation](/services/bathroom-renovations), wall blocking can go in behind the tile so grab bars can be added later, exactly where they’re needed.' },
  ],

  local: {
    tag: 'In Manitoba',
    title: 'Is there help paying for accessibility renovations in Manitoba?',
    intro:
      'Yes, two programs can help. The federal Home Accessibility Tax Credit applies to eligible work for a person 65 or older or eligible for the disability tax credit, and the Province lists a seniors’ home adaptation program run by March of Dimes Canada. Check each one’s rules before the work starts, because terms and funding change.',
    items: [
      { title: 'Home Accessibility Tax Credit', text: 'CRA describes it as a non-refundable federal credit. A qualifying individual, 65 or older at the end of the year or eligible for the disability tax credit, can claim up to $20,000 of eligible expenses a year. Certain relatives can claim it too.' },
      { title: 'What Work Qualifies', text: 'CRA says the work must let the person get into, move around or function in the home, or reduce the risk of harm there. Household appliances, financing costs and work done mainly to add value to the home don’t count.' },
      { title: 'Safe and Healthy Home for Seniors', text: 'The Province lists up to $5,000 ($6,500 in rural and remote areas) for seniors 65 or older, and family members who have seniors living with them, with a combined household income of $60,000 or less. March of Dimes Canada administers it (1-866-906-6006).' },
      { title: 'Bathroom Permits', text: 'The City of Winnipeg names bathrooms among the home renovations that may need a building permit, and new plumbing or wiring can need separate trade permits. We confirm what your project needs and coordinate the permits and inspections.' },
      { title: 'Ramps', text: 'Whether a ramp needs a permit depends on the home and the design. We confirm it with the City or your municipality before building, and plan the slope, landings and handrails to suit your entrance.' },
      { title: 'Outside the City', text: `In ${NEARBY_AREAS_TEXT}, the local municipality or planning district issues permits.` },
    ],
    sources: [
      { label: 'Canada Revenue Agency: Line 31285, Home accessibility expenses', url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html', accessed: CHECKED },
      { label: 'Province of Manitoba: Housing options and care planning for seniors (Safe and Healthy Home for Seniors)', url: 'https://gov.mb.ca/seniors/resources/housing-options-and-care-planning.html', accessed: CHECKED },
      { label: 'City of Winnipeg: Home renovations', url: 'https://www.winnipeg.ca/building-development/building-renovating/home-improvement-projects/home-renovations', accessed: CITY_CHECKED },
    ],
  },

  gallery: null,

  process: {
    tag: 'How It Works',
    title: 'From the First Visit to a Safer Home',
    desc: 'The same four steps for one grab bar or a full bathroom, and you know the price before we start.',
    steps: [
      { num: '01', title: 'On-Site Visit', text: 'We see the entrance and the bathroom, talk through daily routines and any mobility aids, and measure. The visit is free.' },
      { num: '02', title: 'Written Quote', text: 'A free written quote that lists each accessibility item separately, which also helps if you claim a tax credit or apply to a program.' },
      { num: '03', title: 'Build', text: 'Permits arranged where needed, then the work done with the home protected and the area cleaned up at the end of each day.' },
      { num: '04', title: 'Walkthrough', text: 'We test every bar, the shower and the ramp with you, and fix anything that doesn’t feel right before we call it finished.' },
    ],
  },

  testimonial: null,

  faqsTitle: 'Accessibility Renovation Questions',
  faqs: [
    { q: 'Do you install grab bars in Winnipeg?', a: 'Yes. We install grab bars by the toilet, in the shower and beside the tub, anchored into blocking or framing so they can take a person’s weight. If the wall is open during a bathroom renovation, we add blocking so bars can go exactly where they’re needed, now or later.' },
    { q: 'Can you turn a bathtub into a walk-in shower?', a: 'Usually, yes, where the drain and the space allow. A low or curbless entry depends on the floor structure, which we check at the free on-site visit. If it’s the home’s only tub, think about whether anyone in the house still needs one before it comes out.', more: { label: 'Bathroom renovations in Winnipeg', to: '/services/bathroom-renovations' } },
    { q: 'Do you build wheelchair ramps?', a: 'Yes. We build entrance ramps planned around the doorway, the space in front of it and the person who will use it. The slope, landings and handrails are worked out before building, and we confirm with the City or your municipality whether the ramp needs a permit.' },
    { q: 'Is there a tax credit for accessibility renovations in Canada?', a: 'Yes. The federal Home Accessibility Tax Credit is a non-refundable credit on up to $20,000 of eligible expenses a year, for work that helps a person who is 65 or older, or eligible for the disability tax credit, get into, move around or stay safe in their home. Confirm what qualifies with your accountant.' },
    { q: 'Is there a Manitoba grant for seniors’ home modifications?', a: 'The Province lists the Manitoba Safe and Healthy Home for Seniors Program: up to $5,000 ($6,500 in rural and remote areas) for seniors 65 or older, or family living with them, with a combined household income of $60,000 or less. March of Dimes Canada runs it; call 1-866-906-6006 to check that intake is open.', more: { label: 'Manitoba renovation tax credits and rebates', to: '/blog/manitoba-renovation-tax-credits-rebates' } },
    { q: 'What should the invoice show for a tax credit or grant?', a: 'Each accessibility item listed separately, such as the grab bars, the walk-in shower or the ramp, with its own cost. That makes a claim easier to support. Our written quote and invoice can be itemized that way; confirm what qualifies with your accountant or the program before the work starts.' },
  ],

  // Title, meta description and Service schema for this page. `updated`
  // feeds the sitemap lastmod and WebPage dateModified: bump it only when the
  // page content really changes.
  seo: {
    title: 'Accessibility Renovations Winnipeg | Bridgeland Builders',
    description:
      'Accessibility renovations in Winnipeg: grab bars, walk-in showers and entrance ramps. Free on-site visit and written quote, with permits coordinated.',
    serviceType: 'Accessibility renovation',
    primaryKeyword: 'accessibility renovations Winnipeg',
    updated: CHECKED,
  },

  // No cost page for this service (no Bridgeland price data), so no teaser.
  costTeaser: null,
  // Live pages only are shown; drafts appear when they launch.
  related: ['/services/bathroom-renovations', '/services/home-additions', '/services/general-contracting', '/services/whole-home-renovations'],
  // Unpublished slugs are skipped by ServiceRoute until the post goes live.
  guides: ['manitoba-renovation-tax-credits-rebates', 'which-bathroom-remodel-upgrades-offer-the-best-return-on-investment-for-canadian-homeowners', 'winnipeg-renovation-permits'],
  ownerSignoff: null,
};
