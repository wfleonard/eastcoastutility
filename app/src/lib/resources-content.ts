/**
 * Resource page content. Types and publishing rules live in ./resources.ts.
 *
 * Public facts below were checked against the primary source on 2026-09-28
 * (rule text, agency page, or the railroad's own document) and each page lists
 * those sources. NJDEP rules were amended 2026-09-21: cite dep.nj.gov copies,
 * not Cornell LII, which still shows the old text and old section numbers.
 *
 * Statements in the first person ("we", "our") come from Tom's interview
 * answers, received 2026-12-26. Public facts still follow the
 * primary source.
 *
 * Every `tom` block is a slot for interview material. A page cannot be marked
 * published while any remain.
 */
import type { ResourcePage } from './resources'

const NJAC_16_41 = { label: 'N.J.A.C. 16:41-6.1, utility permit eligibility (Cornell LII)', url: 'https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-16-41-6-1' }
const NJAC_16_41_FEES = { label: 'N.J.A.C. 16:41-8.1, permit fees (Cornell LII)', url: 'https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-16-41-8-1' }
const NJDOT_HOP = { label: 'NJDOT Highway Occupancy Permits and e-Permitting', url: 'https://dot.nj.gov/transportation/business/Highwayoccupancypermits/' }
const NJDEP_7_7A = { label: 'N.J.A.C. 7:7A, Freshwater Wetlands Protection Act Rules (NJDEP, amended Sept. 21, 2026)', url: 'https://dep.nj.gov/wp-content/uploads/rules/rules/njac7_7a.pdf' }
const NJDEP_7_13 = { label: 'N.J.A.C. 7:13, Flood Hazard Area Control Act Rules (NJDEP, amended Sept. 21, 2026)', url: 'https://dep.nj.gov/wp-content/uploads/rules/rules/njac7_13.pdf' }
const NJDEP_7_7 = { label: 'N.J.A.C. 7:7, Coastal Zone Management Rules (NJDEP)', url: 'https://dep.nj.gov/wp-content/uploads/rules/rules/njac7_7.pdf' }
const NJDEP_UTIL = { label: 'NJDEP Land Resource Protection: utility lines', url: 'https://dep.nj.gov/wlm/lrp/common-projects/utility-lines/' }
const NJTA_LTC = { label: 'NJ Turnpike Authority: License to Cross', url: 'https://www.njta.gov/forms-records/license-to-cross/' }
const MONMOUTH_REGS = { label: 'Monmouth County road opening regulations', url: 'https://www.monmouthcountyparks.com/documents/28/regs_PDF.pdf' }
const NJ1CALL_RULES = { label: 'N.J.A.C. 14:2, One-Call Damage Prevention System (NJ One Call)', url: 'https://www.nj1-call.org/wp-content/uploads/2023/03/nj-administrative-code-one-call-rules2022.pdf' }
const NJ1CALL_FAQ = { label: 'NJ One Call FAQ', url: 'https://www.nj1-call.org/faq/' }
const NCDOT_2018 = { label: 'NCDOT bid tabulation, contract D5POC064, March 28, 2018', url: 'https://connect.ncdot.gov/letting/Division%205%20Letting/03-28-2018/D5POC064_Bid%20Tabs%20Report.pdf' }
const IOWA_TR570 = { label: 'Iowa Highway Research Board TR-570, Trenchless Technology practices (2010)', url: 'https://rosap.ntl.bts.gov/view/dot/60806/dot_60806_DS1.pdf' }

const MODIFIED = '2026-12-26'

export const PAGES: ResourcePage[] = [
    // ── A1 ────────────────────────────────────────────────────────────────
    {
        slug: 'njdot-utility-permit-timeline',
        question: 'How long does an NJDOT utility permit take to approve?',
        description:
            'NJDOT allows itself up to 45 days to find a utility opening application complete and 45 more to decide it, but real timelines depend on how clean the first submittal is.',
        group: 'Permits',
        status: 'draft',
        dateModified: MODIFIED,
        answer: [
            'Under N.J.A.C. 16:41, NJDOT has up to 45 days to decide whether a utility opening application is complete, and then up to 45 more days to approve or deny it. On paper that is about three months at the outside. Every request for more information restarts the clock for that step, which is where most of the real delay comes from. In our experience an NJDOT permit commonly takes 4 to 8 weeks, and longer when it goes through resubmittals.',
        ],
        sections: [
            {
                heading: 'The published clock',
                blocks: [
                    { type: 'table', head: ['Step', 'Published limit'], rows: [
                        ['Completeness review', 'Up to 45 days from receipt'],
                        ['Decision once complete', 'Up to 45 days'],
                        ['Applicant response to a request for information', '90 days, or the application is treated as withdrawn'],
                        ['Permit term for a utility opening', '2 years'],
                    ] },
                    { type: 'p', text: 'The clock excludes time the application sits with the applicant, and FHWA review time on Interstates. NJDOT may also extend review for long longitudinal installations: private lines over 660 feet and fiber over 1,320 feet.' },
                ],
            },
            {
                heading: 'What actually happens',
                blocks: [
                    { type: 'p', text: 'Fast approvals come from complete, correct submissions that never need a resubmittal. Slow ones get stuck in back-and-forth revision requests, or waiting on a reviewer, another agency or a utility owner.' },
                    { type: 'tom', prompt: 'Confirm 4 to 8 weeks as the typical range, and give the fastest and slowest approvals from real jobs.' },
                    { type: 'p', text: 'These are the most common reasons our applications come back:' },
                    { type: 'ul', items: [
                        'Incomplete submissions: missing forms, fees, signatures or attachments.',
                        'Plan deficiencies: missing dimensions, bore depths, offsets or existing utility locations.',
                        'Traffic control plans that do not meet MUTCD and NJDOT standards.',
                        'Insurance or bond certificate problems.',
                        'Missing coordination or approvals from other agencies or utility owners.',
                        'Resubmittals that do not fully answer the reviewer’s earlier comments.',
                    ] },
                    { type: 'tom', prompt: 'Does the e-Permitting portal change turnaround compared with paper submittals?' },
                ],
            },
            {
                heading: 'Things that add time before you file',
                blocks: [
                    { type: 'ul', items: [
                        'Only the utility that will own the line can hold the permit. A contractor prepares the package; the utility signs it, or a representative signs with an MT-156 power of attorney.',
                        'A traffic control plan is required for all utility work in the state highway right-of-way.',
                        'Crossings directly under a state highway must be encased unless NJDOT approves a waiver (form MT-159). An uncased trenchless crossing needs a PE-certified technical memo.',
                        'Highways paved within the last five years are closed to openings without a Commissioner waiver.',
                    ] },
                ],
            },
            {
                heading: 'What schedules leave out',
                blocks: [
                    { type: 'p', text: 'General contractors and engineers consistently underestimate the resubmittal cycle after reviewer comments, sign-offs from other agencies and utility owners, traffic control plan approval, insurance and bond paperwork, utility markouts, and seasonal or paving moratoriums.' },
                    { type: 'p', text: 'If a project has to be finished in six weeks, a state highway permit, an NJDEP wetlands or flood hazard permit, or a railroad crossing agreement will usually rule it out. Review and coordination alone can use up the whole window.' },
                    { type: 'tom', prompt: 'How much lead time should an engineer or GC budget for the permit, counting the utility’s own internal sign-off?' },
                ],
            },
        ],
        needsFromTom: [
            'Confirm the 4 to 8 week range, plus the fastest and slowest real approvals',
            'Recommended lead time to budget, including the utility’s own sign-off',
            'Whether the e-Permitting portal changes turnaround',
        ],
        sources: [NJAC_16_41, NJAC_16_41_FEES, NJDOT_HOP],
    },

    // ── A2 ────────────────────────────────────────────────────────────────
    {
        slug: 'njdot-road-opening-permit',
        question: 'NJDOT road opening permit for utility work: how does it work?',
        description:
            'Utility work on a New Jersey state highway needs a Highway Occupancy Permit for a utility opening (form MT-17A), held by the utility owner and designed to the Utility Accommodation rules.',
        group: 'Permits',
        status: 'draft',
        dateModified: MODIFIED,
        answer: [
            'To open, cross or bore under a New Jersey state highway for utility work, you need an NJDOT Highway Occupancy Permit in the utility opening category, applied for on form MT-17A under N.J.A.C. 16:41. The design has to meet the Utility Accommodation rules in N.J.A.C. 16:25. Only the permanent owner of the utility can hold the permit, not the contractor doing the work.',
        ],
        sections: [
            {
                heading: 'Road opening permit vs. utility accommodation',
                blocks: [
                    { type: 'p', text: 'They are two different things that people often use interchangeably. N.J.A.C. 16:41 is the permit: it authorizes the work in the right-of-way. N.J.A.C. 16:25 is the rulebook for how a utility is allowed to sit in a state highway: depth, encasement, separation and detectability. A utility-initiated job goes through the permit. A relocation that NJDOT’s own highway project forces goes through a utility agreement instead.' },
                ],
            },
            {
                heading: 'Fees',
                blocks: [
                    { type: 'table', head: ['Opening size', 'Application', 'Permit', 'Extension'], rows: [
                        ['0–20 sq ft', '$525', '$200', '$200'],
                        ['20–200 sq ft', '$790', '$265', '$265'],
                        ['Over 200 sq ft', '$1,185', '$395', '$395'],
                    ] },
                    { type: 'p', text: 'Fees are nonrefundable. Lane or shoulder closings and test borings carry their own smaller fees. NJDOT may also require a bond or deposit to guarantee restoration; the rule sets no fixed amount, and utilities with many permits can post one blanket bond.' },
                ],
            },
            {
                heading: 'What the application needs',
                blocks: [
                    { type: 'ul', items: [
                        'Form MT-17A, signed by the utility (or by a representative with an MT-156 power of attorney)',
                        'Plans, a traffic control plan, and evidence of existing facilities above and below ground',
                        'Evidence of NJ One Call membership and of public-utility status from the BPU',
                        'Any approved waiver from the 16:25 design standards',
                    ] },
                    { type: 'p', text: 'Applications go to the NJDOT Operations Permit Office, now through the web-based e-Permitting system on the myNJ portal.' },
                ],
            },
            {
                heading: 'Design rules that shape an HDD crossing',
                blocks: [
                    { type: 'ul', items: [
                        'HDD is an accepted method for pipelines under a state highway; entry and exit pits must be beyond the paved area.',
                        'Crossings directly under the highway must be encased unless a waiver is approved.',
                        'Minimum cover is 36 inches for pipelines and for electric and communication lines. For trenchless installs depth is set case by case.',
                        'Open-cut transverse trenches are not allowed on freeways. Crossings must be trenchless from outside the no-access limits.',
                        'Non-metallic lines need trace wire, and as-builts on NJ State Plane coordinates are due within one month.',
                    ] },
                ],
            },
            {
                heading: 'Not every state-looking road is NJDOT',
                blocks: [
                    { type: 'p', text: 'The NJ Turnpike and Garden State Parkway belong to the NJ Turnpike Authority, which requires a License to Cross (minimum $6,000 application fee) instead of an NJDOT permit. County roads have their own permits: Monmouth County, for example, charges $250 for a commercial or utility road opening and requires a bond and insurance naming the County.' },
                ],
            },
            {
                heading: 'In practice',
                blocks: [
                    { type: 'p', text: 'This is how a state highway bore runs from our side:' },
                    { type: 'ol', items: [
                        'Confirm who owns the road, then gather existing utility records, survey data and site photos.',
                        'Prepare the package: plan and profile drawings showing the bore path, depths, offsets and existing utilities, plus the traffic control plan, bond and fees.',
                        'Submit, then work through the reviewer’s comments. One or more resubmittal cycles is typical. Sign-offs from utility owners and other agencies run at the same time.',
                        'Once the permit is approved, request NJ One Call markouts, schedule around any seasonal or paving restrictions, and notify NJDOT before starting.',
                        'Drill. NJDOT may inspect the work and the traffic control.',
                        'After the surface is restored, request final inspection. Closeout and bond release follow acceptance.',
                    ] },
                    { type: 'p', text: 'The biggest delays are usually the resubmittal cycles and waiting on other agencies or utility owners. Certificates with the wrong wording, an expired date or the wrong amount are a common reason a package comes back.' },
                    { type: 'p', text: 'We include permit coordination in the price of most jobs. As a standalone service it is a flat $1,500.' },
                    { type: 'tom', prompt: 'Who signs and files the MT-17A on ECU jobs, and how the hand-off with the utility works.' },
                    { type: 'tom', prompt: 'Insurance and bonding amounts NJDOT has actually asked for on recent jobs.' },
                    { type: 'tom', prompt: 'When an uncased crossing waiver is worth pursuing, and how often it gets approved.' },
                ],
            },
        ],
        needsFromTom: [
            'Who signs and files, and how the utility hand-off works',
            'Real bond and insurance amounts',
            'Who restores the surface: ECU or the GC',
            'Experience with encasement waivers',
        ],
        sources: [NJAC_16_41, NJAC_16_41_FEES, NJDOT_HOP, NJTA_LTC, MONMOUTH_REGS],
    },

    // ── A3 ────────────────────────────────────────────────────────────────
    {
        slug: 'permit-to-bore-under-municipal-road-nj',
        question: 'Do you need a permit to bore under a municipal road in NJ?',
        description:
            'Yes. New Jersey towns regulate street openings by ordinance, and most explicitly include boring under the road. Fees, deposits and paving moratoriums differ town to town.',
        group: 'Permits',
        status: 'published',
        datePublished: '2026-12-26',
        dateModified: MODIFIED,
        answer: [
            'Yes. New Jersey law (N.J.S.A. 40:67-1) lets every municipality set the terms for digging in or under its streets, and town ordinances typically cover boring as well as open cuts. Ocean Township’s code, for example, requires a permit to “cut, dig, drill, bore under” any public way. Expect a fee, a cash deposit or bond, insurance naming the town, and a moratorium on recently paved streets. A straightforward municipal permit typically takes 1 to 3 weeks.',
        ],
        sections: [
            {
                heading: 'What a typical ordinance requires',
                blocks: [
                    { type: 'p', text: 'Two Monmouth County examples show how much the details vary:' },
                    { type: 'table', head: ['', 'Ocean Township', 'Borough of Belmar'], rows: [
                        ['Permit from', 'Township Engineer', 'Borough Clerk'],
                        ['Fee', '$125–$275+ by opening size', 'Set by council resolution'],
                        ['Deposit / bond', '$500–$1,500 cash deposit; $5,000 blanket bond for BPU utilities', 'Per resolution'],
                        ['Insurance', '$300k / $1M bodily injury, $500k property, town as additional insured', 'Per ordinance'],
                        ['New-pavement moratorium', '5 years', '3 years'],
                        ['Permit validity', '90 days', '—'],
                    ] },
                    { type: 'p', text: 'There is no statewide number for any of these. Always read the current ordinance for the specific town, and check for recent amendments: both of these codes changed in the last two years.' },
                ],
            },
            {
                heading: 'Municipal vs. county vs. state road',
                blocks: [
                    { type: 'p', text: 'The permit follows the road owner, not the town the road runs through. A county road through a borough needs a county permit; a state highway needs an NJDOT permit. On a job that crosses more than one, you need each owner’s permit.' },
                ],
            },
            {
                heading: 'How long it takes, and what towns ask for',
                blocks: [
                    { type: 'p', text: 'In our experience a straightforward bore takes about 1 to 3 weeks to permit with a town. Some smaller towns are faster. It takes longer when the municipal engineer has to review the design or the street needs a moratorium waiver. That is still generally quicker than an NJDOT permit, which commonly takes 4 to 8 weeks or more.' },
                    { type: 'p', text: 'Beyond the application itself, plan for these local items:' },
                    { type: 'ul', items: [
                        'A cash escrow or deposit for restoration, set by ordinance',
                        'Review by the municipal engineer',
                        'Police department approval, and paid police details for traffic control',
                        'The town’s own pavement restoration specification',
                        'In some towns, resident notification, restricted work hours or local contractor registration',
                    ] },
                ],
            },
            {
                heading: 'Is there ever no permit required?',
                blocks: [
                    { type: 'p', text: 'Generally no. A bore that never cuts the pavement still needs bore pits, equipment in the right-of-way and traffic control, and there is typically no size or length below which a planned bore is exempt. Some towns offer a simplified permit for minor work outside the paved area.' },
                    { type: 'p', text: 'The main exception is an emergency such as a gas leak, a water main break or a safety-related outage. Work can usually start immediately with prompt notice to the police or municipal engineer, and the permit is filed afterward, usually by the next business day. NJ One Call’s emergency markout procedure still applies. Check the town’s ordinance for its exact deadline.' },
                ],
            },
        ],
        needsFromTom: [],
        sources: [
            { label: 'N.J.S.A. 40:67-1 (Justia)', url: 'https://law.justia.com/codes/new-jersey/title-40/section-40-67-1/' },
            { label: 'Township of Ocean Code, Ch. 8 (eCode360)', url: 'https://ecode360.com/35338040' },
            { label: 'Borough of Belmar Code, Ch. 27 (eCode360)', url: 'https://ecode360.com/35397600' },
            MONMOUTH_REGS,
        ],
    },

    // ── A4 ────────────────────────────────────────────────────────────────
    {
        slug: 'njdep-wetlands-stream-encroachment-utility-crossing',
        question: 'NJDEP permits for utility crossings: wetlands, streams and flood hazard areas',
        description:
            'Under NJDEP rules amended in 2026, an HDD utility crossing under wetlands or a regulated stream generally needs a $1,000 general permit and an inadvertent-return contingency plan.',
        group: 'Permits',
        status: 'draft',
        dateModified: MODIFIED,
        answer: [
            'Under NJDEP’s current rules, directional drilling under freshwater wetlands or a regulated stream usually needs a general permit: General Permit 2 under the Freshwater Wetlands rules and General Permit 12 under the Flood Hazard Area rules. Each costs $1,000 and requires a contingency plan for inadvertent returns (frac-outs). Only a qualifying jack-and-bore with no surface disturbance can skip approval.',
            'This changed recently. Older copies of the rules, including many still online, say HDD under wetlands needs no approval. The NJDEP text amended September 21, 2026 no longer says that.',
        ],
        sections: [
            {
                heading: 'Which permit, and when',
                blocks: [
                    { type: 'table', head: ['Situation', 'Rule', 'What applies'], rows: [
                        ['HDD under freshwater wetlands or transition areas', 'N.J.A.C. 7:7A-7.2 (GP 2)', 'General permit; show no adverse impact or discharge'],
                        ['Jack-and-bore under wetlands, no surface disturbance', 'N.J.A.C. 7:7A-7.2(b)', 'No approval required'],
                        ['HDD under a regulated water / flood hazard area', 'N.J.A.C. 7:13-9.12 (GP 12)', 'General permit'],
                        ['Qualifying jack-and-bore under a regulated water', 'N.J.A.C. 7:13-2.5', 'Exempt; HDD is expressly not exempt'],
                        ['Coastal zone, tidal waters', 'N.J.A.C. 7:7', 'Coastal permit covers flood hazard too; directional drilling required under submerged areas unless not feasible'],
                    ] },
                ],
            },
            {
                heading: 'Does your crossing trigger NJDEP at all?',
                blocks: [
                    { type: 'p', text: 'NJDEP is involved when any part of the work, including bore pits and staging, affects a regulated resource: a regulated stream, its flood hazard area or riparian zone, freshwater wetlands or their transition areas, or the coastal zone. Contaminated soil or groundwater and significant dewatering discharges can also bring NJDEP in.' },
                    { type: 'p', text: 'A crossing that stays entirely within paved or previously disturbed road right-of-way, with no stream, wetland, flood hazard area, coastal area or known contamination nearby, generally does not. Then the road owner’s permit is the one you need.' },
                    { type: 'p', text: '“Stream encroachment permit” is the old name for what is now a Flood Hazard Area permit under N.J.A.C. 7:13. Streams are often bordered by wetlands, so one crossing frequently needs both flood hazard and wetlands approval.' },
                ],
            },
            {
                heading: 'Conditions on an HDD general permit',
                blocks: [
                    { type: 'ul', items: [
                        'Drill with potable water and NSF 60/61-certified drilling fluids.',
                        'Submit a contingency plan for inadvertent returns.',
                        'Under a stream channel, keep the top of the line at least 4 feet below the channel bottom and level for 10 feet beyond each top of bank.',
                        'No tree clearing in the riparian zone, and pits outside the floodway and riparian zone.',
                        'Grout abandoned boreholes and the top 5 feet of entry and exit points.',
                        'Wetlands mitigation is required for permanent disturbance of 0.1 acre or more.',
                    ] },
                ],
            },
            {
                heading: 'Timeline',
                blocks: [
                    { type: 'p', text: 'NJDEP has 20 working days to find an application complete and 90 calendar days after that to decide, with one optional 30-day extension. The two rules differ on a missed deadline: a flood hazard application is deemed approved, but a wetlands application is not.' },
                    { type: 'p', text: 'In our experience a general permit takes about 30 to 60 days and an individual permit commonly takes 3 to 6 months or more. An individual permit comes into play when the work exceeds the general permit limits: open-cutting a stream, larger wetland or riparian disturbance, or impacts to threatened or endangered species habitat.' },
                    { type: 'p', text: 'The lead time general contractors never budget is the work before the application: wetland delineation and a Letter of Interpretation, flood hazard verification, public notice, answering completeness deficiencies, and seasonal or species timing restrictions. That can add several months before the review clock even starts.' },
                    { type: 'tom', prompt: 'Do 30 to 60 days (general) and 3 to 6 months (individual) still hold under the rules amended September 21, 2026?' },
                    { type: 'tom', prompt: 'A frac-out or near-miss and how the contingency plan played out (if he will share one).' },
                ],
            },
        ],
        needsFromTom: [
            'Confirm the timelines hold under the 2026 rules',
            'A contingency-plan story from the field',
        ],
        sources: [NJDEP_7_7A, NJDEP_7_13, NJDEP_7_7, NJDEP_UTIL, { label: 'NJDEP Resilient Environments and Landscapes (REAL) rules', url: 'https://dep.nj.gov/njreal/' }],
    },

    // ── A5 ────────────────────────────────────────────────────────────────
    {
        slug: 'nj-railroad-turnpike-utility-crossing-permits',
        question: 'Railroad and toll road utility crossings in New Jersey: who approves what?',
        description:
            'Each New Jersey railroad and toll authority runs its own crossing process, with its own fees and rules. Plan on 3 to 12 months for a railroad and 2 to 4 months for the Turnpike Authority.',
        group: 'Permits',
        status: 'published',
        datePublished: '2026-12-26',
        dateModified: MODIFIED,
        answer: [
            'There is no single permit. Each railroad (NJ TRANSIT, Amtrak, Conrail, CSX and Norfolk Southern) and each toll road authority has its own application, fees, insurance requirement and engineering spec. Review fees alone run from $750 to over $5,000 per crossing, and railroad protective liability insurance and flagging are extra. Plan on 3 to 12 months for a railroad, 2 to 4 months for the Turnpike or Parkway, and $1,800 to $2,500 a day for each railroad flagger.',
        ],
        sections: [
            {
                heading: 'Railroad crossings at a glance',
                blocks: [
                    { type: 'table', head: ['Owner', 'Apply through', 'Review / application fee', 'Notes'], rows: [
                        ['NJ TRANSIT', 'Real Estate, Use and Occupancy Permits', '$750 pipe crossing (N.J.A.C. 16:77)', 'Annual permit fee from $317'],
                        ['Amtrak', 'Amtrak third-party property portal', '$3,000 pipeline crossing review', 'Permit to Enter $2,000; approval “may take a few months”'],
                        ['Conrail', 'Application for Pipe or Wire Occupations', '$750 application + $750 document + $1,500 engineering', '$2,500 RPL insurance fee'],
                        ['CSX', 'CSX Property Portal', '$3,315 standard, $5,575 variance', 'HDD is always a variance'],
                        ['Norfolk Southern', 'RailPros portal', '$2,500 pipeline crossing', '$1,900 RPL risk fee option'],
                    ] },
                ],
            },
            {
                heading: 'How long each one takes',
                blocks: [
                    { type: 'p', text: 'These are the lead times we plan around, from application to permission to work:' },
                    { type: 'table', head: ['Owner', 'Lead time', 'What drives it'], rows: [
                        ['NJ Turnpike / Garden State Parkway', '2–4 months', 'Engineering review, traffic control plan, bond and inspection'],
                        ['Conrail', '3–6 months', 'PE-sealed plan and profile, then a license agreement and right of entry'],
                        ['NJ TRANSIT', '4–9 months', 'Engineering review of the bore design, plus a force account agreement for flagging and inspection'],
                        ['Amtrak', '6–12 months', 'Engineering review, stricter on electrified Northeast Corridor track, plus a force account agreement'],
                    ] },
                    { type: 'p', text: 'Every one of them sets its own insurance requirements and must be named on the policy. Get the required limits in writing for your specific crossing before you price the job. Limits your current policy does not meet are a common hole in a low bid.' },
                ],
            },
            {
                heading: 'Depth under track',
                blocks: [
                    { type: 'p', text: 'Conrail and Norfolk Southern both require casing and carrier pipes at least 5½ feet below base of rail, and uncased gas lines at least 10 feet. They differ on when HDD is even considered: Norfolk Southern at more than 10 feet of cover, Conrail at more than 15 feet for pipe 6 inches and under or 25 feet for larger pipe. CSX treats every HDD as a variance with its own interim guidelines.' },
                ],
            },
            {
                heading: 'Toll roads',
                blocks: [
                    { type: 'p', text: 'Crossing the NJ Turnpike or Garden State Parkway requires a License to Cross from the NJ Turnpike Authority, with a minimum $6,000 nonrefundable application fee, plus a separate traffic permit for work affecting lanes. The Atlantic City Expressway is handled by the South Jersey Transportation Authority.' },
                ],
            },
            {
                heading: 'Flagging: the number that surprises people',
                blocks: [
                    { type: 'p', text: 'Published flagging rates are $1,500 a day at Amtrak and $2,100 a day at CSX, and a flagger is typically required for the whole time a crew is on railroad property.' },
                    { type: 'p', text: 'What we see on New Jersey jobs is $1,800 to $2,500 per day per flagger. The contractor pays it, and flaggers have to be booked 3 to 4 weeks out.' },
                ],
            },
        ],
        needsFromTom: [],
        sources: [
            { label: 'NJ TRANSIT permitting', url: 'https://www.njtransit.com/permitting' },
            { label: 'N.J.A.C. 16:77-1.4, NJ TRANSIT utility fees (Cornell LII)', url: 'https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-16-77-1-4' },
            { label: 'Amtrak utility installations', url: 'https://www.amtrak.com/utility-installations' },
            { label: 'Amtrak permit process', url: 'https://www.amtrak.com/permit-process' },
            { label: 'Conrail instructions for occupations', url: 'https://conrail.com/wp-content/uploads/2022/02/Instructions-for-Occupations-on-Conrail-Property.pdf' },
            { label: 'Conrail CE-8 pipeline specifications', url: 'https://conrail.com/wp-content/uploads/2022/02/Conrail-CE-8-2021.pdf' },
            { label: 'CSX permitting information packet', url: 'https://www.csx.com/share/wwwcsx15/assets/File/Customers/Property/permit-information-packet.pdf' },
            { label: 'Norfolk Southern pipe and wire', url: 'https://www.norfolksouthern.com/en/rail-development-property/ns-property/projects-on-ns-property/pipe-and-wire' },
            { label: 'Norfolk Southern NSCE-8 pipeline specifications', url: 'https://www.norfolksouthern.com/content/dam/nscorp/pdf/public-projects/Specs-pipeline-occupancy-NSCE-8%20-1.24.24.pdf' },
            NJTA_LTC,
        ],
    },

    // ── A6 ────────────────────────────────────────────────────────────────
    {
        slug: 'nj-one-call-markout-requirements',
        question: 'NJ One Call markout requirements before drilling',
        description:
            'In New Jersey you must call 811 at least 3 and no more than 10 business days before drilling; the ticket lasts 45 business days and the hand-dig zone is 2 feet.',
        group: 'Permits',
        status: 'draft',
        dateModified: MODIFIED,
        answer: [
            'Before any drilling or boring in New Jersey, call 811 (NJ One Call) at least 3 and no more than 10 business days before you start. Utilities have 3 business days to mark or report no facilities. The ticket stays valid for 45 business days if you keep the marks up, and no mechanized equipment may work within 2 feet of a marked line until it has been exposed by hand.',
        ],
        sections: [
            {
                heading: 'The rules in one table',
                blocks: [
                    { type: 'table', head: ['Rule', 'New Jersey requirement'], rows: [
                        ['Notice', '3 to 10 business days before excavation'],
                        ['Operator response', 'Mark or report “no facilities” within 3 business days'],
                        ['Ticket life', '45 business days, if work starts within 10 and marks are maintained'],
                        ['Hand-dig zone', '2 feet horizontally from the outside of a marked facility'],
                        ['Area marked', 'Inside your white-lined area plus facilities within 10 feet of it'],
                        ['Penalty', '$1,000–$2,500 per day per violation, up to $25,000'],
                    ] },
                    { type: 'p', text: 'New Jersey’s 2-foot hand-dig zone is different from the national APWA default of facility width plus 18 inches each side, so out-of-state crews should not assume the rule they know.' },
                ],
            },
            {
                heading: 'Marking colors in New Jersey',
                blocks: [
                    { type: 'table', head: ['Color', 'Facility'], rows: [
                        ['Red', 'Electric'],
                        ['Yellow', 'Gas, oil, steam, petroleum, hazardous liquids'],
                        ['Orange', 'Telephone, fiber, cable TV, communications'],
                        ['Blue', 'Water, slurry'],
                        ['Green', 'Sewer'],
                        ['White', 'Proposed excavation'],
                    ] },
                ],
            },
            {
                heading: 'Drilling is excavation',
                blocks: [
                    { type: 'p', text: 'New Jersey’s definition of excavation expressly includes drilling, boring and tunneling. The One Call rules have no separate HDD section, so the general rules apply to the full bore path, and on a state highway the One Call confirmation number must reach NJDOT at least 72 hours before work begins.' },
                    { type: 'tom', prompt: 'How ECU verifies crossings along a bore path before drilling (potholing practice).' },
                ],
            },
            {
                heading: 'When a markout is wrong or missing',
                blocks: [
                    { type: 'p', text: 'Call NJ One Call with the original ticket number, name the utility that did not mark, and request an update ticket. Under the rules, an operator that fails to mark is liable for the excavator’s resulting costs and downtime. If you hit a gas or hazardous-liquid line, call 911 first, then the operator.' },
                    { type: 'p', text: 'When something looks wrong, we call for a re-mark and document it. Watch for private laterals in particular: do not assume a markout covers them.' },
                    { type: 'tom', prompt: 'A real story of a markout being wrong or a utility not showing, and what happened next.' },
                    { type: 'tom', prompt: 'What an incomplete markout looks like in the field.' },
                ],
            },
        ],
        needsFromTom: [
            'A real wrong-markout story, with sign-off',
            'Potholing practice along a bore path',
            'What an incomplete markout looks like',
        ],
        sources: [NJ1CALL_RULES, NJ1CALL_FAQ, { label: 'APWA uniform color code and marking guidelines', url: 'https://www.apwa.org/wp-content/uploads/APWA-Guide_UniformTempMarkingsNEW-V1-02-25-22.pdf' }],
    },

    // ── B1 ────────────────────────────────────────────────────────────────
    {
        slug: 'directional-boring-cost-per-foot-new-jersey',
        question: 'How much does directional boring cost per foot in New Jersey?',
        description:
            'Directional boring in New Jersey runs about $25 to $60 per foot in soil and two to three times that in rock, plus $2,500 to $5,000 mobilization. Small jobs start around $6,000.',
        group: 'Cost',
        status: 'published',
        datePublished: '2026-12-26',
        dateModified: MODIFIED,
        answer: [
            'Directional boring in New Jersey costs about $25 to $60 per foot in soil, and two to three times that in rock. Mobilization adds $2,500 to $5,000, and the smallest job worth bringing a rig out for is about $6,000. Those are our own numbers as of December 2026, and they do not include surface restoration.',
        ],
        sections: [
            {
                heading: 'New Jersey price ranges',
                blocks: [
                    { type: 'table', head: ['Item', 'Typical range'], rows: [
                        ['Drilling in soil', '$25–$60 per foot'],
                        ['Drilling in rock', '2 to 3 times the soil rate'],
                        ['Mobilization', '$2,500–$5,000'],
                        ['Minimum job', 'About $6,000'],
                        ['Permit coordination', 'Included on most jobs; $1,500 flat if standalone'],
                    ] },
                    { type: 'p', text: 'As a rough example, 300 feet in soil works out to $7,500 to $18,000 of drilling plus mobilization, or about $10,000 to $23,000 before restoration, traffic control and any permit or flagging fees. A big job for us is around 1,500 feet of 12-inch.' },
                    { type: 'p', text: 'These are planning ranges, not a quote. Ground conditions and access decide where a specific job lands.' },
                ],
            },
            {
                heading: 'What moves the price, ranked',
                blocks: [
                    { type: 'ol', items: [
                        'Rock. It multiplies the per-foot price by two to three.',
                        'Length.',
                        'Diameter.',
                        'Access for the rig, the pits and the pipe.',
                        'Surface restoration.',
                        'Permits.',
                    ] },
                ],
            },
            {
                heading: 'What people underestimate',
                blocks: [
                    { type: 'p', text: 'Restoration. It is usually handled by the general contractor rather than the driller, so it does not show up in the boring price, and it gets left out of the budget. The other costs that sit outside a per-foot number are traffic control, police details and, near a railroad, flaggers at $1,800 to $2,500 per day each.' },
                ],
            },
            {
                heading: 'Red flags in a low bid',
                blocks: [
                    { type: 'ul', items: [
                        'A per-foot price well below the soil range with no rock clause or ground-condition contingency. That usually means change orders later.',
                        'Permits, traffic control, police details or railroad flaggers that are excluded or vague.',
                        'No mention of who does the restoration.',
                        'Mobilization or a minimum too low to cover real costs.',
                        'A schedule that ignores NJDOT, NJDEP or railroad lead times.',
                        'Insurance limits that will not meet the railroad’s or agency’s requirements.',
                        'No allowance for potholing or verifying existing utilities.',
                    ] },
                    { type: 'p', text: 'A bid that competes only on footage usually shifts the risk and the cost back to the general contractor once the job starts.' },
                ],
            },
            {
                heading: 'Public bid data for comparison',
                blocks: [
                    { type: 'p', text: 'State DOT bid results are a useful check on simple conduit work, but they are out of state and several years old. A 2018 North Carolina DOT conduit contract received directional drilling bids of $27.70 and $33.00 per foot for 1- to 3-inch conduit across 8,200 feet. That sits toward the low end of our New Jersey soil range, as you would expect for a long run of small conduit.' },
                ],
            },
        ],
        needsFromTom: [],
        sources: [NCDOT_2018],
    },

    // ── B2 ────────────────────────────────────────────────────────────────
    {
        slug: 'hdd-vs-open-cut-cost-comparison',
        question: 'HDD vs. open-cut trenching: when is each actually cheaper?',
        description:
            'Trenching is usually cheaper under about 100 to 150 feet in grass with shallow cover. Under pavement, directional drilling starts to win at roughly 30 to 50 feet.',
        group: 'Cost',
        status: 'published',
        datePublished: '2026-12-26',
        dateModified: MODIFIED,
        answer: [
            'In grass or open ground with less than about 4 to 5 feet of cover, open-cut trenching is usually cheaper for runs under about 100 to 150 feet. Under pavement the crossover drops to roughly 30 to 50 feet, because restoration costs more than the bore almost immediately. Crossings of state highways, railroads, streams and wetlands favor directional drilling at virtually any length.',
        ],
        sections: [
            {
                heading: 'The crossover at a glance',
                blocks: [
                    { type: 'table', head: ['Situation', 'Usually cheaper'], rows: [
                        ['Grass or open ground, under 4–5 ft of cover, under about 100–150 ft', 'Open cut'],
                        ['Grass or open ground, longer runs', 'HDD'],
                        ['Under pavement, under about 30–50 ft', 'Open cut'],
                        ['Under pavement, over about 30–50 ft', 'HDD'],
                        ['Deeper than about 6 ft', 'Shifts toward HDD as shoring and dewatering add up'],
                        ['State highway, railroad, stream or wetland crossing', 'HDD at virtually any length'],
                    ] },
                    { type: 'p', text: 'These are rules of thumb from our own pricing. Rock can move any of them, because it multiplies the drilling cost by two to three.' },
                ],
            },
            {
                heading: 'When we tell customers to just dig it',
                blocks: [
                    { type: 'ul', items: [
                        'The run is short and shallow in grass or open ground. Our minimum of about $6,000 and mobilization of $2,500 to $5,000 cost more than the trench.',
                        'The area is already being excavated or rebuilt, so restoration is happening anyway.',
                        'There is no room for bore pits.',
                        'The corridor is too congested with existing utilities to steer through safely.',
                        'It is a gravity line, such as a sewer, that needs tight grade control. Trenching does that better.',
                    ] },
                ],
            },
            {
                heading: 'Why the answer flips',
                blocks: [
                    { type: 'p', text: 'Under pavement, an open cut brings saw-cutting, new base, paving, mill-and-overlay or infrared seam requirements, police details and lane closures. General contractors usually miss the crossover because they compare the footage price and leave out restoration. On footage alone trenching often does look better: on one public DOT contract, trenching bid at $12–$13 a foot against $27.70–$33 for directional drilling of the same conduit.' },
                    { type: 'p', text: 'The direct cost of digging is only part of an open-cut job. A 2010 Iowa DOT research report on trenchless methods cites estimates that up to 70% of the total cost of an underground utility project can be backfill, compaction and replacing pavement and landscaping. HDD also costs little more as depth increases, while a trench gets wider, needs shoring and costs more with every foot of depth.' },
                    { type: 'p', text: 'The same report is candid about HDD’s risks: settlement, heave and drilling-fluid returns, and a failed trenchless job can cost considerably more than a trench would have.' },
                ],
            },
        ],
        needsFromTom: [],
        sources: [NCDOT_2018, IOWA_TR570],
    },
]
