// Content extracted verbatim (lightly formatted) from the WisdmLabs Board Note,
// "AMJ 2026 Review and JAS 2026 Execution Plan", 14 July 2026.
// The "In-person speaking notes" section is intentionally excluded.

export const SECTIONS = [
  { id: "bottom-line", nav: "Bottom line", title: "Board-level bottom line" },
  { id: "amj-review", nav: "AMJ Review", title: "AMJ 2026: objectives, outcomes and lessons" },
  { id: "diagnosis", nav: "Diagnosis", title: "Strategic diagnosis" },
  { id: "priorities", nav: "Priorities", title: "JAS 2026 strategic priorities" },
  { id: "portfolio", nav: "Portfolio", title: "Use-case portfolio choices" },
  { id: "channels", nav: "Channels", title: "Channel execution plans" },
  { id: "closing", nav: "Closing", title: "Closing statement" },
] as const;

// ── KPI strip ──
export const KPIS = [
  { val: "89", down: "vs 132", lbl: "AMJ inbound leads (prior quarter)" },
  { val: "–32.6%", lbl: "Quarter-on-quarter lead decline" },
  { val: "30 Jul", lbl: "All non-AI service pages committed live" },
  { val: "₹10 L", lbl: "Approved JAS paid-media envelope" },
  { val: "200", lbl: "JAS target MQLs ($4,000+ ICP-fit)" },
  { val: "25", lbl: "JAS target clients (12.5% MQL→client)" },
] as const;

// ── Section 1: Board-level bottom line ──
export const BOTTOM_LINE: string[] = [
  "AMJ did not deliver the planned growth system. Inbound leads were 89 versus 132 in the preceding quarter: a 32.6% quarter-on-quarter decline. The supplied data does not establish website performance as the sole cause.",
  "Website readiness was the central operational constraint: intermittent performance and Core Web Vitals concerns, delayed redesign, unavailable or misaligned service pages, weak proof, sub-ICP signals and incomplete attribution combined to reduce conversion effectiveness.",
  "The June website commitment was missed because clarity, decision rights and accountability between stakeholders were insufficient. Direction is now aligned. All non-AI service landing pages are committed for 30 July 2026; the two AI pages are outside that date and remain validation builds.",
  "JAS will not market every capability equally. WooCommerce Build is the main scale opportunity followed by Design and Development. AI Commerce Operations will be validated; Migration and LearnDash remain focused, high-intent plays; Embedded Engineering is a cross-sell; net-new Shopify builds are deprioritized.",
  "The approved paid-media envelope is ₹10 lakh for JAS. Spend will be re-pointed into fewer, intent-led campaigns and will be judged on qualified commercial leads, not advertising-platform conversions.",
  "The JAS target is 200 MQLs and 25 clients, with an MQL defined as an ICP-fit prospect representing a $4,000+ opportunity.",
  "No immediate Board decision is required. The principal dependency is management execution: page delivery, proof production, lead-stage discipline, single-point accountability and rapid correction when milestones move off track.",
];

// ── Section 2: AMJ Review ──
export const AMJ_REVIEW: { lead: string; text: string }[] = [
  {
    lead: "Facts and interpretation.",
    text: "The 89 versus 132 figures are treated as inbound leads because no stronger historical classification is available. They should not be compared directly with the new 200-MQL target until raw lead, MQL, SQL, proposal and client definitions are normalized. Management observed weak Core Web Vitals and website instability; however, a separate June technical assessment cited in the validation study concluded speed was not the primary bottleneck. The evidence-supported conclusion is therefore broader: website readiness—performance, page availability, positioning, proof, tracking and conversion design—constrained growth. Recent technical stabilization is encouraging but is not yet a quantified business outcome.",
  },
  {
    lead: "What continued to work.",
    text: "Use-case content aimed at business pain points is strengthening discoverability and credibility. The latest July Ahrefs snapshot shows 391 organic keywords (+34), estimated traffic of 1.8K (+260), 161 top-three rankings (+59) and presence in 186 AI Overviews (+73). The CERN thought-leadership article entered the top ten in roughly ten days and recorded an early click-through rate of approximately 4%. LLM-originated leads, a high-ticket design-and-development conversion and early thought-leadership traction are positive signals, but they remain leading indicators rather than proof of repeatable revenue.",
  },
];

export const AMJ_METRICS = [
  { val: "391", lbl: "Organic keywords", delta: "+34" },
  { val: "1.8K", lbl: "Estimated traffic", delta: "+260" },
  { val: "161", lbl: "Top-three rankings", delta: "+59" },
  { val: "186", lbl: "AI Overviews present", delta: "+73" },
] as const;

// ── Section 3: Strategic diagnosis ──
export const DIAGNOSIS: { label: string; text: string }[] = [
  {
    label: "What constrained growth",
    text: "The growth engine was fragmented. Pages and campaigns moved at different speeds; several offers lacked buyer-visible proof; paid activity relied on platform conversions that did not consistently map to qualified leads; and outbound engagement was not converted into meetings.",
  },
  {
    label: "What the business learned",
    text: "Demand exists, but not equally across services. Search volume alone is a poor prioritization rule. Right to win, proof, deal size, website readiness, recurring potential and lead quality change the portfolio choices.",
  },
  {
    label: "Why JAS is narrower",
    text: "WooCommerce Build combines demand, authority, commercial value and strategic fit. Design/CRO and AI have attractive economics or demand but are proof-gated. Migration and LearnDash are valuable niches, not volume engines. Shopify Build lacks proof and fit. Embedded Engineering is best sold after trust is established.",
  },
  {
    label: "Foundational implication",
    text: "Website readiness, case-study proof, attribution and reply conversion are not supporting activities; they are the operating system through which paid, content and outbound produce commercial outcomes.",
  },
];

// ── Section 4: JAS strategic priorities ──
export const PRIORITIES: {
  tag: string;
  title: string;
  fields: { k: string; v: string }[];
}[] = [
  {
    tag: "Priority 1",
    title: "Restore the website as a dependable lead-generation and conversion asset",
    fields: [
      { k: "Objective", v: "Deliver all non-AI service pages by 30 July, stabilize performance, remove low-ticket signals and align pages to ICP pain, proof and intent." },
      { k: "Rationale", v: "The June redesign missed its date; key Learning and Migration pages were unavailable in the July validation; Design credibility is weakened when WisdmLabs’ own experience is not strong." },
      { k: "Milestones", v: "July: freeze scope, assign one accountable delivery owner, establish page-level acceptance criteria and launch all non-AI pages by 30 July. August: optimize conversion using live lead-quality and search-term data. September: complete page refinements and quarter-end conversion review. The two AI pages remain validation work and are not part of the 30 July commitment." },
      { k: "Measures", v: "Leading: pages launched; tracking validated; Core Web Vitals monitored; case studies embedded. Outcome: MQLs and conversion rate by page." },
    ],
  },
  {
    tag: "Priority 2",
    title: "Focus the portfolio on evidence-backed use cases",
    fields: [
      { k: "Objective", v: "Concentrate resources on opportunities with a credible route to $4,000+ engagements." },
      { k: "Rationale", v: "The validation scorecard identifies WooCommerce Build as scale-ready conditional on page/proof fixes; Design + Dev as the next opportunity. AI Commerce as validate opportunities; Migration and LearnDash as demand-constrained; Embedded as cross-sell; Shopify Build as deprioritized." },
      { k: "Milestones", v: "July: publish portfolio roles and align pages, campaigns, content and outbound offers. August: review MQL quality by use case and reallocate effort. September: retain, scale or stop each validation based on qualified pipeline and proof created." },
      { k: "Measures", v: "Leading: channel effort mapped to approved roles; no unapproved use-case proliferation. Outcome: MQLs, proposals, clients and deal mix by use case." },
    ],
  },
  {
    tag: "Priority 3",
    title: "Scale paid acquisition with tighter structure and quality controls",
    fields: [
      { k: "Objective", v: "Use the approved ₹10 lakh quarterly envelope to capture high-intent demand without scaling weak pages or low-quality conversions." },
      { k: "Rationale", v: "AMJ spend was approximately ₹9.2 lakh. Campaign data showed pockets of efficiency, but platform conversions were not a reliable proxy for commercial leads and several campaigns were fragmented or landing-page constrained." },
      { k: "Milestones", v: "July: consolidate design/redesign; restructure WordPress/Woo customization, Migration, Website Management and LearnDash; pause generic AI, Hire WP and Bug Fixing; retire the legacy Woo Development setup and retain build intent in the new Woo architecture. Launch Site Speed only when its page is signed off. August: weekly query/negative review and fortnightly budget reallocation. September: scale only campaigns producing MQLs at acceptable economics." },
      { k: "Measures", v: "Leading: search quality, landing-page conversion, clean attribution. Outcome: cost per MQL, qualified pipeline and clients—not platform conversions." },
    ],
  },
  {
    tag: "Priority 4",
    title: "Compound credibility through content, proof and social distribution",
    fields: [
      { k: "Objective", v: "Turn domain authority and thought leadership into buyer trust, search capture and sales proof." },
      { k: "Rationale", v: "Organic and AI-search indicators are improving, but newer services—especially Conversion-led Design and AI—lack sufficient buyer-visible evidence. Existing case studies rely too heavily on developer recollection and occasional ENE documents." },
      { k: "Milestones", v: "July: prioritize the 28 case studies on key pages and build an evidence pack from HubSpot, client emails, Basecamp, call transcripts, original enquiries, changing requirements, objections, decision triggers and reasons for selection. August: publish the first enriched batches and repurpose each priority article/case study into LinkedIn founder POVs, carousels and short posts, plus Instagram carousels/reels. September: all 28 upgraded case studies live; filtering and organization completed as far as source access permits." },
      { k: "Measures", v: "Leading: case studies upgraded; priority content published; top-three and AI Overview presence; qualified social engagement. Outcome: assisted MQLs, page conversion and proof usage in proposals." },
    ],
  },
  {
    tag: "Priority 5",
    title: "Convert outbound engagement into meetings, proposals and revenue",
    fields: [
      { k: "Objective", v: "Move outbound from activity volume to closed-deal contribution." },
      { k: "Rationale", v: "Behance generates roughly two qualified conversations per week, while six email campaigns produced 16 replies and LinkedIn produced about 39 accepted connections—but email and LinkedIn produced zero meetings." },
      { k: "Milestones", v: "July and August: run conversion experiments across Behance, verified Instantly lists and prospect-centric LinkedIn; activate referral and selected partnership tracks. September: scale only channels that move conversations to calls, proposals and closes." },
      { k: "Measures", v: "Outcome: calls, proposals, closes and revenue." },
    ],
  },
];

// ── Section 5: Use-case portfolio choices ──
export type RoleClass =
  | "role-scale"
  | "role-validate"
  | "role-maintain"
  | "role-crosssell"
  | "role-deprioritize";

export const PORTFOLIO: {
  useCase: string;
  role: string;
  roleClass: RoleClass;
  evidence: string;
  constraint: string;
  action: string;
  signal: string;
}[] = [
  {
    useCase: "WooCommerce Build & Customization",
    role: "Scale",
    roleClass: "role-scale",
    evidence: "~4,250 US + 2,600 UK commercial demand; DR 73; #1 for “woocommerce development”; $10–40K deal potential.",
    constraint: "Page/intent alignment, premium proof and freelancer-contaminated traffic.",
    action: "Align build page, publish 3–5 proof assets, run paid/content/outbound.",
    signal: "MQL and proposal growth from ICP-fit build enquiries.",
  },
  {
    useCase: "Conversion-led Design",
    role: "Validate to scale",
    roleClass: "role-validate",
    evidence: "Large, low-CPC demand pool; separate Shopify CRO signal.",
    constraint: "No CRO case studies; own-site credibility and historical campaign weakness.",
    action: "New page, diagnostic offer, 2–3 result-led case studies; controlled paid/outbound.",
    signal: "Repeatable $4K+ MQLs and credible before/after evidence.",
  },
  {
    useCase: "AI for Commerce Operations",
    role: "Validate / build",
    roleClass: "role-validate",
    evidence: "Large buyable pool, high deal values and promising paid efficiency.",
    constraint: "No client proof; nascent assets; AI page not in 30 July commitment.",
    action: "Develop proof, service page and tightly qualified pilot campaigns.",
    signal: "2–3 client outcomes and qualified AI-commerce pipeline.",
  },
  {
    useCase: "AI for Learning Operations",
    role: "Incubate",
    roleClass: "role-maintain",
    evidence: "Relevant LearnDash adjacency and AI Botkit learning capability.",
    constraint: "Thin demand, beta assets and no client case studies.",
    action: "Develop proof under Learning proposition; avoid broad scale claims.",
    signal: "Pilot use case and referenceable client outcome.",
  },
  {
    useCase: "Platform Migration",
    role: "Maintain (high-intent niche)",
    roleClass: "role-maintain",
    evidence: "Best historical intent and proof; 125+ migrations; 4.82% prior ad-group conversion.",
    constraint: "Demand ceiling and recent execution/landing-page failure.",
    action: "Launch hub/source pages, capped paid, risk-assessment CTA and proof.",
    signal: "Qualified high-value migration leads within a capped budget.",
  },
  {
    useCase: "LearnDash / Learning Platform",
    role: "Maintain; partner/content-led",
    roleClass: "role-maintain",
    evidence: "Stable category, partner status, endorsement and $8–35K potential.",
    constraint: "Thin service-buyer demand, 404 page and incomplete proof.",
    action: "Launch page, comparison/AI-learning content, selective search and ecosystem partnerships.",
    signal: "Qualified partner/content leads rather than paid volume.",
  },
  {
    useCase: "Embedded Engineering",
    role: "Cross-sell / retention",
    roleClass: "role-crosssell",
    evidence: "Highest-LTV recurring endpoint; strong relationship fit.",
    constraint: "Thin, freelancer-contaminated direct search demand.",
    action: "Offer after Build, Migration, AI and LearnDash delivery; targeted ABM only.",
    signal: "Conversion of project clients into $3–10K/month relationships.",
  },
  {
    useCase: "Shopify Build",
    role: "Deprioritize",
    roleClass: "role-deprioritize",
    evidence: "Raw demand exists but right to win, proof, readiness and strategic fit are weak.",
    constraint: "Saturated ecosystem and no build proof.",
    action: "Do not launch as a net-new build offer. Retain Shopify-to-Woo migration and narrow Shopify CRO testing.",
    signal: "No material resource diversion; evidence threshold defined for reconsideration.",
  },
];

// ── Section 6: Channel execution plans ──
export const CHANNELS: {
  channel: string;
  change: string;
  delivery: string;
  stopRule: string;
}[] = [
  {
    channel: "Website and landing pages",
    change: "From delayed, fragmented delivery to one controlled release plan.",
    delivery: "All non-AI pages live by 30 July; tracking, proof, premium signals and performance acceptance included.",
    stopRule: "Adjust if scope changes, tracking is incomplete or performance regresses; no paid scale before sign-off.",
  },
  {
    channel: "Paid acquisition",
    change: "From fragmented campaigns and platform-conversion optimization to fewer intent-led campaigns tied to MQLs.",
    delivery: "Consolidated Search/retargeting architecture; ₹10 lakh approved quarter envelope; generic AI and weak legacy campaigns paused; Site Speed launches with page.",
    stopRule: "Weekly query review; fortnightly allocation; pause on poor lead quality, missing attribution or no MQL signal after the approved test window.",
  },
  {
    channel: "Organic and content",
    change: "From technical/feature content toward buyer problems, business outcomes and thought leadership.",
    delivery: "Use-case clusters across design, redesign, migration, management, commerce, learning, speed and SEO; timely thought leadership in AI search, commerce and WordPress.",
    stopRule: "Reduce or refresh topics with cannibalization/duplication; judge by qualified traffic, assisted MQLs and page movement.",
  },
  {
    channel: "Case studies and proof",
    change: "From recollection-led summaries to evidence-backed buying narratives.",
    delivery: "28 priority case studies enriched through CRM, email, Basecamp, calls and original enquiries; service-specific proof gaps addressed over the quarter.",
    stopRule: "Do not publish unsupported metrics; mark missing evidence and seek client permission for recorded-call material.",
  },
  {
    channel: "LinkedIn and Instagram",
    change: "From one-off promotion to systematic repurposing.",
    delivery: "Each priority article/case study becomes a founder POV, carousel, short insight and visual proof asset.",
    stopRule: "Stop formats generating vanity engagement without qualified profile visits, conversations or assisted leads.",
  },
  {
    channel: "Outbound",
    change: "From opens, invites and replies to conversion and revenue.",
    delivery: "Behance conversion, verified email lists, prospect-centric LinkedIn, referral/YouTube/Wellfound tests; one reply owner, SLA and packaged offers.",
    stopRule: "Park channels that fail to create meetings after the defined test; maintain Dribbble passively and keep Upwork/other tracks parked.",
  },
  {
    channel: "Selling.com evaluation",
    change: "Evaluation only; not an approved implementation.",
    delivery: "Assess database, intent, sequencing, contact management and CRM-lifecycle support. During evaluation it complements—not replaces—Instantly, HubSpot and LinkedIn.",
    stopRule: "July due diligence and integration map; proposed four-week pilot in August only after cost/compliance approval; scale/exit decision in September. Exit for weak data, bounce above 5%, poor CRM fit, no meeting lift or unacceptable cost per MQL.",
  },
];

export const SELLING_NOTE = {
  lead: "Selling.com pilot design.",
  text: "The proposed evaluation owner is the Head of Growth/Marketing with Marketing Operations. The workflow should be: database/intent signal → contact verification → compliant outreach/sequence → reply handling → HubSpot lifecycle and commercial follow-up. Pilot cost is to be confirmed before activation. The test should compare one proven outbound ICP and one strategic commerce ICP against the current stack, using verified-contact rate, bounce, reply-to-meeting conversion, MQL quality, CRM completeness, cost per MQL and user effort. No current system should be retired until the pilot demonstrates superior economics and control.",
};

// ── Section 7: Closing statement ──
export const CLOSING = {
  lead: "The JAS plan is more executable than AMJ because it is narrower and governed differently.",
  text: "It concentrates acquisition on evidence-backed use cases, restores non-AI landing-page readiness by a fixed date, upgrades buyer proof, converts outbound through one response system, and separates committed delivery from validation work. The plan will be judged on 200 qualified opportunities and 25 clients—not on traffic, impressions, opens or platform conversions alone. Confidence rests on clear choices, owners, milestones and stop rules; the remaining risk is execution discipline.",
};
