// Renovation cost hub — content for /renovation-cost-winnipeg (rendered by
// src/pages/CostGuidePage.jsx; shape documented in ./index.js).
//
// PRICES: only the starting ranges Bridgeland's own public instant estimator
// uses (estimator.bridgelandbuilders.com/api/services, read 2026-10-13). The
// estimator publishes min/max per size tier and per option but not how it
// combines them, so this page never adds ranges together or quotes a total.
// The estimator has no data for whole-home, additions or commercial work:
// those are "priced after the on-site visit", never given a number here.
// Timelines are the figures already published on the service pages.
// External facts (permits, permit fees, GST, financing, closed federal
// programs) are linked to the official page in `sources`, checked on the date
// shown. The GST card states only what the CRA pages say (the rate, and that
// construction services are taxable): no Manitoba RST wording and nothing about
// how Bridgeland itself quotes tax. The permit-fee card gives no dollar figure:
// fees change every January in the City's schedule.
// Refresh every January with the new estimator ranges (title year = period).

import { OFFICE_HOURS_SHORT, REPLY_TIME, SITE_PHONE, TIMELINES } from '../facts.js';

const ACCESSED = '2026-10-13';
// Sources re-checked (or added) for the tax, permit-fee and larger-project copy.
const CHECKED = '2026-10-15';

export default {
  id: 'renovation-cost-winnipeg',
  path: '/renovation-cost-winnipeg',
  serviceSlug: null,
  status: 'live',

  seo: {
    title: 'Home Renovation Costs in Winnipeg (2026) | Bridgeland',
    description:
      'Winnipeg renovation costs from our instant estimator: bathrooms from $16,000, basements from $25,000, kitchens from $40,000, and what moves the price.',
    primaryKeyword: 'home renovation cost Winnipeg',
    published: '2026-10-13',
    updated: '2026-12-22',
  },

  eyebrow: 'Renovation Costs',
  h1: { title: 'HOME RENOVATION COSTS', highlight: 'IN WINNIPEG' },
  intro:
    'Starting ranges from our own instant estimator for kitchens, bathrooms and basements, what moves them, and how to get a written quote for your project.',

  answerHeading: 'How much does a renovation cost in Winnipeg?',
  answer:
    'Our [instant estimator](/instant-quote) starts a bathroom renovation in Winnipeg at $16,000, a basement development at $25,000 and a kitchen renovation at $40,000. The size of the space sets the range, and your fixtures, finishes and extras move it from there. Whole-home renovations, additions and commercial projects are priced after a free on-site visit.',

  dataBasis: {
    source: 'Bridgeland Builders instant estimator starting ranges (public price guide)',
    period: 'October 2026',
    note: 'Starting ranges before your on-site visit; your written quote is final.',
  },

  tables: [
    {
      caption: 'Starting ranges in our instant estimator, by service',
      head: ['Service', 'Starting range by size', 'Typical timeline'],
      rows: [
        ['[Bathroom renovation](/services/bathroom-renovations/cost)', '$16,000–$36,000 (up to 50 sq ft through 150+ sq ft)', TIMELINES.bathroom.short],
        ['[Basement development](/services/basement-renovations/cost)', '$25,000–$150,000 (up to 500 sq ft through 1,500 sq ft)', TIMELINES.basement.short],
        ['[Kitchen renovation](/services/kitchen-renovations/cost)', '$40,000–$190,000 (up to 100 sq ft through over 200 sq ft)', `${TIMELINES.kitchen.short} once cabinets are on site`],
      ],
      note: 'Each service links to its full cost guide. Ranges cover the size of the space. Options such as a new shower, cabinets, countertops, flooring or an egress window each have their own range in the estimator. Your written quote after the free on-site visit is the final price.',
    },
  ],

  driversTitle: 'What changes the cost of a renovation',
  driversDesc: 'The same few things move the price on almost every job. These are what we look at during the on-site visit.',
  drivers: [
    {
      title: 'The size of the space',
      text: 'Size sets the starting range in our estimator. A bathroom up to 50 sq ft starts at $16,000; a basement up to 500 sq ft starts at $25,000. More area means more material and more labour hours.',
    },
    {
      title: 'Layout changes',
      text: 'Keeping plumbing, gas lines and walls where they are keeps a job simpler. Moving a sink or toilet, or taking out a wall, brings in more trades, and a load-bearing wall needs a beam and the right permits.',
    },
    {
      title: 'Finish level',
      text: 'Stock or custom cabinets, laminate or quartz, a standard vanity or a custom one: finishes are where two similar rooms end up at different prices. The estimator shows the range it uses for each choice.',
    },
    {
      title: 'What is behind the walls',
      text: 'Older homes can hide old wiring, tired plumbing or water damage that only shows up at demolition. Ask at the on-site visit how anything found behind the walls would be handled and priced.',
    },
    {
      title: 'Permits and code items',
      text: 'Finishing a basement or adding a bedroom needs a building permit, kitchens and bathrooms often do, and electrical and plumbing work have permits of their own. Code items, such as a bedroom egress window or a backwater valve on new below-grade plumbing, are part of the price.',
    },
    {
      title: 'Changes once work starts',
      text: 'Swapping a tile, a fixture or the layout after materials are ordered changes the cost. Settling your choices before you sign keeps surprises down; ask for any change to be priced in writing before it is made.',
    },
    {
      // CRA facts only (sources): the rate, and construction services are taxable.
      title: 'Do you pay GST on a renovation in Manitoba?',
      text: 'Generally, yes. GST is 5% in Manitoba, according to the [Canada Revenue Agency’s GST/HST rates](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html), and the CRA lists construction services, such as framing, plumbing, electrical and flooring work, as taxable. When you compare quotes, ask whether each price includes GST.',
    },
    {
      // No dollar figure: the fees change every January (2026 schedule in sources).
      title: 'How much is a building permit in Winnipeg?',
      text: 'It depends on the work. The City of Winnipeg sets permit fees in its yearly [fees and charges schedule](https://www.winnipeg.ca/building-development/fees-charges). For a house, an addition is charged by its floor area and a renovation by each floor it affects, and some work by its declared value. Electrical and plumbing permits carry fees of their own.',
    },
  ],

  sections: [
    {
      h2: 'What does $100,000 get you in a Winnipeg renovation?',
      blocks: [
        {
          t: 'p',
          x: 'In our instant estimator, $100,000 falls inside the medium kitchen range (100–200 sq ft, $80,000–$139,999) and at the top of the medium basement range (501–1,000 sq ft, $45,000–$100,000). It is well above the bathroom size ranges, which top out at $36,000 before a new tub, shower or other options.',
        },
        {
          t: 'p',
          x: 'Where a budget like this lands depends on how much of the house is being opened up. A medium kitchen with semi-custom cabinets and quartz counters is a different job from a basement with a new bathroom and an egress window, even at a similar price.',
        },
        {
          t: 'p',
          x: 'Our guide to [choosing between a full renovation and partial upgrades](/blog/how-to-choose-between-a-full-renovation-and-partial-upgrades) can help you decide how far to take it.',
        },
      ],
    },
    {
      h2: 'Is there a renovation cost per square foot in Winnipeg?',
      blocks: [
        {
          t: 'p',
          x: 'We don’t price renovations by the square foot, because cost isn’t spread evenly across a room. A small bathroom packs plumbing, tile and fixtures into very little floor, while a basement spreads framing and drywall over a large open area. That’s why our estimator starts from size ranges, then factors in your choices.',
        },
        {
          t: 'p',
          x: 'Compare the two smallest tiers: a bathroom up to 50 sq ft starts at $16,000–$20,000, and a basement up to 500 sq ft starts at $25,000–$80,000. Ten times the floor area doesn’t mean ten times the price.',
        },
        {
          t: 'p',
          x: 'For national figures, our guide to [home renovation costs in Canada](/blog/home-renovation-cost-canada) explains what Statistics Canada does and doesn’t publish.',
        },
      ],
    },
    {
      h2: 'What is usually the most expensive part of a renovation?',
      blocks: [
        {
          t: 'p',
          x: 'The size and scope of the job, more than any single finish. In our estimator, a new tub-and-shower combo ($12,000–$18,000) or a new shower ($10,000–$15,000) is the largest bathroom option, and in kitchens the size range moves the price far more than any cabinet or countertop choice. Moving plumbing or walls adds more.',
        },
        {
          t: 'p',
          x: 'Work hidden in walls and floors is the other big variable, especially in older homes: wiring, drains and structure that need updating once they are exposed. The estimator can’t see those, so they are priced after the on-site visit. If you own an older house, our guide to [renovating a character home in Winnipeg](/blog/renovating-a-character-home-in-winnipeg) covers what to expect.',
        },
      ],
    },
    {
      h2: 'How much contingency should you keep for a renovation?',
      blocks: [
        {
          t: 'p',
          x: 'Many homeowners keep a contingency on top of the quoted price, and it makes the most sense in older homes or on jobs that open up walls and floors. We don’t publish a set percentage, because the right cushion depends on the house. Ask us at the on-site visit what we would plan for in yours.',
        },
        {
          t: 'p',
          x: 'If something unexpected turns up once work starts, ask for the fix to be priced in writing before that work goes ahead, so you decide with the number in front of you.',
        },
        {
          t: 'p',
          x: 'Changes you choose part-way through also change the cost, as the federal [Office of Consumer Affairs renovation guide](https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations) points out, so settling finishes before you sign helps keep the budget steady.',
        },
        {
          t: 'p',
          x: 'For a step-by-step way to set your budget, see our [home renovation planning guide](/blog/home-renovation-planning-guide-canada).',
        },
      ],
    },
    {
      h2: 'What about whole-home, additions and commercial work?',
      // Linked from the cost teasers on those service pages.
      id: 'priced-after-a-visit',
      blocks: [
        {
          t: 'p',
          x: 'Whole-home renovations, home additions and commercial projects aren’t in our instant estimator, because their scope varies too much to price from a few questions. They are priced after a free on-site visit, with a written quote that sets out what is included before any work begins.',
        },
        // Three H3s, no dollar figures (the estimator has no data for these):
        // drivers only, each from the service page's owner-confirmed copy or
        // the City pages in `sources`; timelines from facts.js.
        { t: 'h3', x: 'How is a whole-home renovation priced?' },
        {
          t: 'p',
          x: `From a written scope, set out room by room after the on-site visit. Most [whole-home renovations](/services/whole-home-renovations) run ${TIMELINES.wholeHome.short}, depending on the size of the house and how much of it is being renovated. What moves the cost of a whole-home renovation in Winnipeg:`,
        },
        {
          t: 'li',
          x: '**How much of the house is included:** the number of rooms, and whether the work runs in stages while you live there or all at once.',
        },
        {
          t: 'li',
          x: '**Layout and structure:** moving non-structural walls is simpler; taking out a load-bearing wall needs a beam and the right permits.',
        },
        {
          t: 'li',
          x: '**Wiring and plumbing:** in an older house, outdated wiring and plumbing are often replaced while the walls are open.',
        },
        {
          t: 'li',
          x: '**Permits:** creating a new bedroom or finishing an undeveloped level needs a building permit, and electrical and plumbing work need their own permits.',
        },
        { t: 'h3', x: 'What drives the cost of a home addition in Winnipeg?' },
        {
          t: 'p',
          x: `Many straightforward [home additions](/services/home-additions) take ${TIMELINES.addition.short} once permits and materials are ready. What a house extension costs comes down to:`,
        },
        {
          t: 'li',
          x: '**Size and use:** a kitchen or bathroom in the addition brings plumbing, venting and the trade permits that go with them.',
        },
        {
          t: 'li',
          x: '**Foundation and structure:** soil and foundation conditions, and any structural changes to the existing house.',
        },
        {
          t: 'li',
          x: '**Zoning and permits:** the City of Winnipeg requires a development permit under its Zoning By-law and a building permit for every house addition, plus trade permits for electrical or plumbing work.',
        },
        {
          t: 'li',
          x: '**Joining the existing house:** matching rooflines, floor heights, siding and trim, and extending heating, electrical and plumbing into the new space.',
        },
        { t: 'h3', x: 'What drives commercial renovation costs?' },
        {
          t: 'p',
          x: '[Commercial renovations](/services/commercial-renovations) for offices, stores, restaurants, hotels and clinics are scoped around your lease, your opening date and the hours you need to keep trading. The main cost drivers:',
        },
        {
          t: 'li',
          x: '**The scope of the fit-up:** separate [interior demolition](/blog/commercial-interior-demolition-winnipeg) from the cost of new walls, ceilings, lighting, washrooms and finishes.',
        },
        {
          t: 'li',
          x: '**Building systems:** electrical, data and HVAC changes for the new floor plan, with the trade permits that work needs.',
        },
        {
          t: 'li',
          x: '**Code items:** a change of use, a fire separation or an accessibility upgrade, which we flag at the site visit.',
        },
        {
          t: 'li',
          x: '**Working hours:** evening, weekend or phased work, so you can keep trading through as much of the project as possible.',
        },
        {
          t: 'p',
          x: 'If you’re considering a [vacant storefront in Winnipeg](/blog/vacant-storefront-renovation-winnipeg), check which upgrades the landlord will cover. If an architect is drawing up the layout, [involving a contractor early](/blog/early-contractor-involvement-architects) can help you compare design options against your budget.',
        },
        {
          t: 'p',
          x: 'To get a number for any of these, [book a free on-site visit](/book-online). For business budgets, our guide to [the biggest cost factors in commercial renovation](/blog/the-biggest-cost-factors-in-commercial-renovation-projects) explains what moves the price.',
        },
      ],
    },
    {
      h2: 'How do homeowners pay for a renovation?',
      blocks: [
        {
          t: 'p',
          x: 'Many homeowners talk to their own bank or credit union, and one option many consider is a home equity line of credit. Whatever you choose, get your written quote first, so you know the amount you actually need to borrow.',
        },
        {
          t: 'p',
          x: 'The [Financial Consumer Agency of Canada](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html) explains that a home equity line of credit is secured by your home, that you may borrow up to 65% of your home’s value, and that if you don’t pay it back you could lose your home. It is worth reading before you sign anything.',
        },
        {
          t: 'p',
          x: 'Two federal programs are closed: the [Canada Greener Homes Grant](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/closed-canada-greener-homes-grant) and the [Canada Greener Homes Loan](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-loan) no longer accept new applications. For what is open now, see our guides to [Manitoba renovation tax credits and rebates](/blog/manitoba-renovation-tax-credits-rebates) and [home renovation financing in Canada](/blog/home-renovation-financing-canada).',
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'How long does a renovation take in Winnipeg?',
      a: `It depends on the room. On our jobs, a typical bathroom takes ${TIMELINES.bathroom.words}, a kitchen ${TIMELINES.kitchen.words} once the cabinets are on site, and a basement ${TIMELINES.basement.words}. Whole-home renovations usually run ${TIMELINES.wholeHome.words}, and many straightforward additions take about the same once permits and materials are ready.`,
    },
    {
      q: 'Do I need a permit to renovate in Winnipeg?',
      a: 'Often, yes. Finishing a basement or creating a new bedroom requires a building permit, and the City of Winnipeg says kitchens and bathrooms may need one. Electrical and plumbing work need their own permits. Cosmetic work, such as painting or new flooring, doesn’t. We coordinate permits and inspections with the City or your local municipality.',
    },
    {
      q: 'How is the instant estimate different from a written quote?',
      a: 'The instant estimator gives a starting range from the size and options you choose. It can’t see your house, so wiring, plumbing, structure and site conditions aren’t in it. The written quote comes after a free on-site visit, is based on measurements and the scope we agree, and is the final price.',
    },
    {
      q: 'What does a written renovation quote include?',
      a: 'Ours sets out the scope of work and what is included, the permits and inspections the job needs, and the price, with taxes shown, so you know where you stand before work begins. When comparing quotes from different contractors, check them line by line: a lower total sometimes means something has been left out.',
    },
    {
      q: 'How do I get an exact price for my renovation?',
      a: `Book a free on-site visit, or call ${SITE_PHONE}, ${OFFICE_HOURS_SHORT}. We look at the space, talk through what you want, and follow up with a free written quote. If you want a ballpark first, the instant estimator gives you a starting range. We reply to every request within ${REPLY_TIME}.`,
    },
  ],

  sources: [
    {
      label: 'City of Winnipeg — Information Bulletin 2026-007-B, Building permit requirements for housing',
      url: 'https://www.winnipeg.ca/media/6116',
      accessed: CHECKED,
    },
    {
      label: 'City of Winnipeg — Home renovations (building permit requirements)',
      url: 'https://www.winnipeg.ca/building-development/building-renovating/home-improvement-projects/home-renovations',
      accessed: ACCESSED,
    },
    {
      label: 'City of Winnipeg — Additions & attached garages (development and building permits)',
      url: 'https://www.winnipeg.ca/building-development/building-renovating/home-improvement-projects/additions-attached-garages',
      accessed: CHECKED,
    },
    {
      label: 'City of Winnipeg — Planning, Development & Building Fees and Charges',
      url: 'https://www.winnipeg.ca/building-development/fees-charges',
      accessed: CHECKED,
    },
    {
      label: 'City of Winnipeg — 2026 Fees and Charges Schedule (building permits for housing)',
      url: 'https://legacy.winnipeg.ca/finance/files/2026FeesandChargesSchedule.pdf',
      accessed: CHECKED,
    },
    {
      label: 'Canada Revenue Agency — GST/HST calculator (and rates)',
      url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html',
      accessed: CHECKED,
    },
    {
      label: 'Canada Revenue Agency — GST/HST and home construction (taxable construction services)',
      url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-home-construction.html',
      accessed: CHECKED,
    },
    {
      label: 'Office of Consumer Affairs (Government of Canada) — Home renovations',
      url: 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations',
      accessed: ACCESSED,
    },
    {
      label: 'Financial Consumer Agency of Canada — Home equity lines of credit',
      url: 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html',
      accessed: ACCESSED,
    },
    {
      label: 'Natural Resources Canada — Canada Greener Homes Grant (program closed)',
      url: 'https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/closed-canada-greener-homes-grant',
      accessed: ACCESSED,
    },
    {
      label: 'Natural Resources Canada — Canada Greener Homes Loan (program closed)',
      url: 'https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-loan',
      accessed: ACCESSED,
    },
  ],

  estimatorKey: 'overall',
  estimatorTitle: 'See a starting price for your kitchen, bathroom or basement',
  estimatorDesc:
    'Pick a service, then answer a few quick questions to see the starting range our estimator uses for your project. It’s free and there’s no obligation.',

  related: [
    '/services/kitchen-renovations/cost',
    '/services/bathroom-renovations/cost',
    '/services/basement-renovations/cost',
    '/instant-quote',
    '/book-online',
    '/services/whole-home-renovations',
    '/services/home-additions',
    '/services/commercial-renovations',
  ],
};
