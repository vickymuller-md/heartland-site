import { APP_RELEASE } from './software-release';
import { HEARTLAND_NETWORK, HEARTLAND_EXTERNAL_LINKS } from '@heartland/ui';
import Link from 'next/link';
import { CANDIDATE_VERSION } from './implementation/materials';

const APP_CAMPAIGN = 'utm_source=heartlandprotocol.org&utm_medium=referral&utm_campaign=ecosystem_navigation';

function appHref(path = ''): string {
  return `https://app.heartlandprotocol.org${path}?${APP_CAMPAIGN}`;
}

// ---------------------------------------------------------------------------
// Content tables
// ---------------------------------------------------------------------------

interface ModuleSpec {
  number: string;
  slug: string;
  title: string;
  problem: string;
  points: { label: string; detail: string }[];
  artifact: { label: string; href: string };
  callout: string;
}

const MODULES: ModuleSpec[] = [
  {
    number: '01', slug: 'module-01', title: 'Risk Stratification',
    problem: 'Bring access barriers and social context into a structured discussion of heart failure follow-up.',
    points: [
      { label: 'Proposed HEARTLAND score', detail: 'An educational heuristic incorporating clinical and rural-access variables. It is not a validated prognosis or a substitute for established instruments.' },
      { label: 'Context before interpretation', detail: 'Review the inputs, missing information and source dates alongside the clinical situation.' },
      { label: 'Research boundary', detail: 'Explore the calculator with fictional values. Prospective validation remains a research objective.' },
    ],
    artifact: { label: 'Explore risk calculator', href: appHref('/risk-calculator') },
    callout: 'A calculated category is not a diagnosis, a treatment order or evidence that the framework improves outcomes.',
  },
  {
    number: '02', slug: 'module-02', title: 'GDMT Optimization',
    problem: 'Organize medication review, access barriers and the information needed for clinician-led decisions.',
    points: [
      { label: 'Medication context', detail: 'Explore the guideline-directed medical therapy (GDMT) pathway and its source references.' },
      { label: 'Access planning', detail: 'The Generic Bridge material discusses affordability and assistance pathways. Actual price, coverage, availability and eligibility require verification.' },
      { label: 'Individual review', detail: 'Medication selection and changes require qualified review of the full clinical record, current guidance and institutional policy.' },
    ],
    artifact: { label: 'Explore GDMT pathway', href: appHref('/gdmt-pathway') },
    callout: 'This overview is not a dosing card or permission to start, hold or substitute a medication.',
  },
  {
    number: '03', slug: 'module-03', title: 'Telephone-Based Titration',
    problem: 'Make room for telephone and paper workflows when digital access is limited.',
    points: [
      { label: 'Digital and analog routes', detail: 'Compare communication channels, documentation needs, escalation ownership and contingency plans.' },
      { label: 'Clinician-led follow-up', detail: 'Review the checklist as educational material. Contact cadence and medication decisions require an approved local plan.' },
      { label: 'Hózhó trial context', detail: 'The trial studied clinician-led telephone medication optimization with home blood pressure monitoring in Navajo Nation.' },
    ],
    artifact: { label: 'Explore titration checklist', href: appHref('/titration-checklist') },
    callout: 'Hózhó did not establish equivalence between a telephone call and smart-home sensors, or validate the HEARTLAND App.',
  },
  {
    number: '04', slug: 'module-04', title: 'Discharge Transitions',
    problem: 'Connect education, medication reconciliation and follow-up responsibility across a transition.',
    points: [
      { label: 'Education and teach-back', detail: 'Review understanding, accessible materials and the means to seek help. Resource tiers do not remove the need for essential safety education.' },
      { label: 'Medication access', detail: 'Identify reconciliation, supply and affordability issues for the responsible clinical team.' },
      { label: 'Follow-up ownership', detail: 'Make the planned contact, responsible person, unresolved questions and escalation route explicit.' },
    ],
    artifact: { label: 'Explore discharge bundle', href: appHref('/discharge') },
    callout: 'An educational checklist is not evidence that a patient received teaching, medication or follow-up.',
  },
  {
    number: '05', slug: 'module-05', title: 'Remote Monitoring',
    problem: 'Show how measurements, missing data, review capacity and follow-up fit together.',
    points: [
      { label: 'Source and recency', detail: 'Distinguish when a measurement was collected from when it was entered or reviewed.' },
      { label: 'Review responsibility', detail: 'A displayed alert does not prove delivery or review. Emergency procedures and staffing must be defined locally.' },
      { label: 'Operational feasibility', detail: 'Budget for equipment, connectivity and staff time without assuming extra revenue. Verify device, documentation and payer requirements. Telephone calls or a paper diary alone cannot establish eligibility to bill Medicare for remote patient monitoring.' },
    ],
    artifact: { label: 'Explore remote monitoring', href: appHref('/remote-monitoring') },
    callout: 'Remote-monitoring trials evaluate specific care programs. Their findings do not establish the performance of this platform.',
  },
  {
    number: '06', slug: 'module-06', title: 'Comorbidity Management',
    problem: 'Keep coexisting conditions visible during heart failure review.',
    points: [
      { label: 'Connected clinical context', detail: 'Explore material covering rhythm disorders, kidney disease, diabetes and other coexisting conditions.' },
      { label: 'Questions for review', detail: 'Identify missing assessments and questions to bring to the responsible clinician.' },
      { label: 'Individualized decisions', detail: 'Screening, testing and treatment depend on the full record and current clinical guidance, not a promotional-page cutoff.' },
    ],
    artifact: { label: 'Explore comorbidity manager', href: appHref('/comorbidity-manager') },
    callout: 'A topic appearing in a checklist is not a diagnosis or an instruction to order a test or treatment.',
  },
  {
    number: '07', slug: 'module-07', title: 'Primary Care Coordination',
    problem: 'Make the next owner, unresolved question and handoff visible.',
    points: [
      { label: 'Structured handoff', detail: 'Situation, Background, Assessment and Recommendation (SBAR) provide a shared documentation structure.' },
      { label: 'Assisted drafting', detail: 'In the synthetic sandbox, compare AI-proposed Situation and Background wording before accepting it. Assessment and Recommendation remain provider-owned.' },
      { label: 'Accountable follow-up', detail: 'In a fictional case, ask the receiving clinician to confirm the task and due time. Verify that the plan comes back and that someone accepts each remaining action.' },
    ],
    artifact: { label: 'Explore SBAR in the synthetic sandbox', href: appHref('/sandbox') },
    callout: 'A draft, a saved handoff and a completed real-world contact are different states.',
  },
  {
    number: '08', slug: 'module-08', title: 'Implementation Guidance',
    problem: 'Plan around local staffing, infrastructure and governance before any real-world activation.',
    points: [
      { label: 'Resource tiers', detail: 'Compare what a team can provide locally with the work a partner has agreed to cover. Leave any unverified service open for review.' },
      { label: 'Readiness', detail: 'Check protected time by role and shift, backup coverage, safety education, downtime procedures and escalation routes.' },
      { label: 'Evaluation', detail: 'Start with synthetic rehearsal. Any study or clinical activation requires its own approved plan and applicable institutional permissions.' },
    ],
    artifact: { label: 'Explore tier selector', href: appHref('/tier-selector') },
    callout: 'More features do not establish readiness. Approval, trained people and a tested workflow remain necessary.',
  },
];

const TIERS = [
  { tier: 'Tier 1', profile: 'Paper and telephone',
    foundation: 'Identify who teaches, calls, reviews the paper log and covers an absent clinician.',
    rehearsal: 'Simulate a missed call. Log the attempt and keep follow-up open.',
    gate: 'Verify protected time, a working backup route and access to required tests.',
    question: 'Who follows up when the assigned nurse is away?' },
  { tier: 'Tier 2', profile: 'Digital and paper records',
    foundation: 'Map access to visits, medication support and laboratory review across both channels.',
    rehearsal: 'Record a corrected result on paper during an outage. Reconcile it when access returns.',
    gate: 'Confirm who checks both records, reviews the correction and communicates the plan.',
    question: 'How will the next shift find the outstanding result?' },
  { tier: 'Tier 3', profile: 'Regional coordination',
    foundation: 'Agree on consultation hours, capacity, escalation routes and the scope of each referral.',
    rehearsal: 'Send a fictional request when the specialist is away. Test the alternate route and return of advice.',
    gate: 'Verify who accepts the consultation and who takes each remaining task when advice returns.',
    question: 'Which tasks stay with the referring team?' },
];

const READINESS_STEPS = [
  { title: 'Design with the people involved', task: 'Ask patients, caregivers and staff which steps would be hard to complete. Include community partners and relevant Tribal leadership when defining local priorities and governance.', owner: 'Site lead and community representatives' },
  { title: 'Check time and coverage', task: 'For each role, compare monthly tasks and minutes per task with protected hours. Include repeat calls, supervision and backup. Identify displaced work and funding gaps.', owner: 'Clinical lead, operations team and executive sponsor' },
  { title: 'Rehearse with fictional cases', task: 'Use the 12 synthetic scenarios. Record what each team demonstrates, what requires prompting and what remains untested. Correct missed safety steps and repeat the exercise.', owner: 'Local and regional teams with an observer' },
  { title: 'Decide whether to proceed', task: 'Document clinical authority, response times by urgency, consent, data sharing, funding and institutional approvals. Agree on minimum observations and progression criteria before any study.', owner: 'Site leadership and authorized reviewers' },
];

const SANDBOX_JOURNEY = [
  { step: '01', title: 'Collection', body: 'Start with the answer, its source and its time.',
    detail: 'Fictional check-in, demo day 1 at 09:00: “I did not record my weight today.” The example contains no measured weight.' },
  { step: '02', title: 'Record', body: 'Separate the original answer from structured fields.',
    detail: 'AI may structure language, but an unprovided weight stays unknown. Selected input and generated-text screens apply on supported paths.' },
  { step: '03', title: 'Signal', body: 'Expose a required-input gap for review.',
    detail: 'Registered rules and documented monitoring-gap policies set simulated routing. The language model does not assign the disposition.' },
  { step: '04', title: 'Human review', body: 'Check the evidence before choosing an action.',
    detail: 'Example owner: demo reviewer. Source, unknown fields and routing reason are reviewed together; AI wording is only a proposal.' },
  { step: '05', title: 'Documented outcome', body: 'Keep the next owner and unresolved work visible.',
    detail: 'Illustrated outcome: clarification remains pending. No real contact, delivery or clinical benefit is demonstrated.' },
];

const SANDBOX_CAPABILITIES = [
  {
    label: 'Command Center + Copilot',
    title: 'A reviewable morning round',
    body: 'Run three simulated calls, follow progress, hear a text-and-voice morning brief, ask the queue, and inspect the read-only tool trace behind each answer.',
  },
  {
    label: 'Outreach + Daily Loop',
    title: 'Displayed exceptions keep their source context',
    body: 'Source transcript, structured extraction, unknowns, rule ID, owner, and fictional outcome stay together. Compare proposed Situation and Background wording with accept, reject, and undo; Assessment and Recommendation remain provider-owned.',
  },
  {
    label: 'Patient 360 + Pathways + Coordination',
    title: 'One case, end to end',
    body: 'Review a 60-second brief, source freshness, trends, safety data, protocol context, ownership, deadline, and the next handoff in the fictional workflow.',
  },
  {
    label: 'Patient Today + Impact',
    title: 'Bilingual check-ins with visible limits',
    body: 'Try English or Spanish by tap, text, or optional voice. Missing answers route to review; Impact reports tour behavior, not clinical efficacy.',
  },
  {
    label: 'Protocol Guide + Public Tools',
    title: 'Ask and explain without changing the result',
    body: 'Ask a bounded assistant about published protocol content with references, or request a plain-language explanation of a deterministic tool result. The AI layer does not recalculate the score or threshold.',
  },
];

const ATLAS_RELEASE = { version: 'v0.3.0', doi: '10.5281/zenodo.25369928' };
const ECOSYSTEM_DESCRIPTIONS: Partial<Record<string, string>> = {
  app: 'Educational companion with synthetic workflows, calculators, bounded AI and human review.',
  scoring: 'Ten weighted criteria, 0–18 points. Source archive v1.0.2; the calculator still uses npm v1.0.0. Zod is required. Proposed framework pending validation.',
  atlas: 'Compare county cardiology records with straight-line distances from 1,372 Critical Access Hospitals. The map cannot verify travel times or appointment availability.',
};

// Archived software/document identities of each ecosystem resource (Zenodo
// version DOIs). The Toolkit and the article keep their
// own identities elsewhere on this page; these never stand in for them.
const ECOSYSTEM_RELEASES: Partial<Record<string, { version: string; doi: string }>> = {
  app: APP_RELEASE,
  scoring: { version: 'v1.0.2', doi: '10.5281/zenodo.23050660' },
  guide: { version: 'v0.2.2', doi: '10.5281/zenodo.23076500' },
  atlas: ATLAS_RELEASE,
  redcap: { version: 'v1.0.2', doi: '10.5281/zenodo.22132635' },
  synthetic: { version: 'v0.3.1', doi: '10.5281/zenodo.23051476' },
  fhir: { version: 'v0.3.0', doi: '10.5281/zenodo.23050675' },
};

const RESPONSIBILITY_LAYERS = [
  ['Synthetic input', 'Fictional values only'],
  ['AI language', 'Converses, extracts, drafts, narrates'],
  ['Registered rules', 'Rules and gap policies set simulated routing'],
  ['Optional voice', 'Microphone off until visitor opt-in'],
  ['Human review', 'Verifies evidence and authorizes the next action'],
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <ModuleIndex />
      <EvidenceLab />
      <OperationalClarifications />
      <ModuleDeepDives />
      <Tiers />
      <ReadinessPlan />
      <Ecosystem />
      <Research />
      <Audience />
      <Author />
      <Disclaimer />
      <ClosingCta />
    </>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

function Hero() {
  return (
    <section className="border-b border-grid bg-terminal">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <p className="text-sm font-medium text-signal">Earlier archives · Toolkit V3.4.1 · App {APP_RELEASE.version}</p>
          <h1 className="mt-6 text-[clamp(2.35rem,6vw,5rem)] leading-[1.04] tracking-tight text-cool">
            Heart failure care{' '}<span className="font-display italic text-[#b4372d]">across rural</span>{' '}communities.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cool/80">
            The HEARTLAND implementation toolkit helps primary care teams explore follow-up after discharge.
            Use fictional cases to test what a local team can cover and when it needs a regional partner.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/implementation" className="inline-flex min-h-12 items-center rounded-full bg-cool px-6 text-base font-medium text-terminal hover:bg-signal-deep">Rehearse a rural handoff →</Link>
            <a href="#evidence-lab" className="inline-flex min-h-12 items-center rounded-full border border-cool/30 px-6 text-base font-medium text-cool hover:bg-panel">Follow one fictional case ↓</a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-signal-deep">Rehearsal candidate {CANDIDATE_VERSION} · Pending clinical review · <a href="https://doi.org/10.5281/zenodo.25370937" className="underline underline-offset-4">View the Zenodo record</a></p>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cool/80">
            Public demonstration only. Do not enter real patient, personal, or health information.
            Privacy-minimized interaction metadata may be recorded. No clinical or regulatory authorization is implied.
          </p>
        </div>
        <aside className="rounded-3xl border border-grid bg-panel p-6 md:col-span-5 md:p-8" aria-labelledby="start-title">
          <p className="text-sm uppercase tracking-widest text-[#b4372d]">Start here</p>
          <h2 id="start-title" className="mt-4 text-2xl font-semibold text-cool">Choose your starting point.</h2>
          <ol className="mt-6 divide-y divide-grid text-base leading-relaxed text-cool/80">
            <li className="py-5"><a href="https://doi.org/10.5281/zenodo.23076249" className="flex min-h-11 items-center font-semibold text-cool underline underline-offset-4">01 · Read Toolkit V3.4.1</a><p className="mt-2">Compare the published edition with the <a href="#evidence" className="underline underline-offset-4">article and software records</a>.</p></li>
            <li className="py-5"><a href={appHref('/sandbox')} className="flex min-h-11 items-center font-semibold text-cool underline underline-offset-4">02 · Explore the synthetic App</a><p className="mt-2">Try population replay, conversations, evidence and human-controlled drafts.</p></li>
            <li className="py-5"><Link href="/implementation#resources" className="flex min-h-11 items-center font-semibold text-cool underline underline-offset-4">03 · Get the rehearsal materials</Link><p className="mt-2">Use the worksheets, training scenarios and workload model with synthetic data only.</p></li>
          </ol>
        </aside>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="the-gap" className="border-b border-grid bg-panel">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-20 md:grid-cols-3">
        <div><p className="text-sm uppercase tracking-widest text-[#b4372d]">The implementation gap</p><h2 className="mt-4 text-3xl leading-tight text-cool">From a recommendation to an accountable workflow.</h2></div>
        <div className="space-y-5 text-base leading-relaxed text-cool/80 md:col-span-2">
          <p>In a fictional month, a rural clinic has 18 hours for 17.85 hours of work. The nurse needs 10.9 hours and has only 9. Who takes the next call?</p>
          <nav aria-label="Implementation rehearsal" className="grid gap-x-6 sm:grid-cols-2">
            {[
              ['capacity', 'Check eight functions'],
              ['handoff', 'Trace a missed call'],
              ['workload', 'Compare hours by role'],
              ['pilot', 'Discuss the day 90 decision'],
            ].map(([id, title], index) => (
              <Link key={id} href={`/implementation#${id}`} className="flex min-h-14 items-center gap-3 border-b border-grid py-2 font-medium text-cool hover:underline">
                <span className="text-sm text-[#b4372d]">0{index + 1}</span>{title} <span aria-hidden="true" className="ml-auto">→</span>
              </Link>
            ))}
          </nav>
          <p>The article describes the framework. Use the toolkit and the clinical implementation companion to <a href="#tiers" className="font-medium underline underline-offset-4">compare available resources</a> and <a href="#readiness" className="font-medium underline underline-offset-4">rehearse a handoff</a>. The clinical effectiveness of the combined workflow remains untested.</p>
          <div className="flex flex-wrap gap-x-6">
            <a href="https://doi.org/10.7759/cureus.104817" className="inline-flex min-h-11 items-center font-medium text-[#b4372d] underline underline-offset-4">Read the HEARTLAND technical report ↗</a>
            <a href="#local-candidate" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">Inspect software deployment status ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModuleIndex() {
  return (
    <section id="modules" className="border-b border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-base uppercase tracking-[0.2em] text-cool/75">Protocol architecture</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight text-cool">
              Eight modules, one workflow.
            </h2>
          </div>
          <p className="max-w-md text-base text-cool/70">
            Explore eight educational topics and their companion tools. The article, toolkit and software are distinct resources; public access does not authorize clinical activation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((m) => (
            <a
              key={m.number}
              href={`#${m.slug}`}
              className="group flex flex-col rounded-2xl border border-grid bg-panel p-5 transition-transform hover:-translate-y-0.5 hover:border-alert"
            >
              <p className="text-base font-medium uppercase tracking-[0.2em] text-[#b4372d]">
                Module {m.number}
              </p>
              <h3 className="mt-2 text-[16px] font-medium text-cool">{m.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-cool/70">
                {m.problem}
              </p>
              <p className="mt-4 text-base text-cool/75 transition-colors group-hover:text-[#b4372d]">
                Jump to detail ↓
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function EvidenceLab() {
  return (
    <section id="evidence-lab" className="scroll-mt-24 border-b border-grid bg-panel">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <p className="text-sm font-semibold text-signal">Published release · {APP_RELEASE.version}</p>
        <h2 className="mt-4 max-w-4xl text-[clamp(2rem,4.4vw,3.7rem)] leading-[1.08] tracking-tight text-cool">
          Follow the evidence.{' '}<span className="font-display italic text-[#b4372d]">Keep people in charge.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-cool/80">
          Explore population replay, simulated outreach, English/Spanish check-ins, Copilot, Patient 360, pathways, coordination and assisted SBAR.
          Follow a fictional case from the rule that flagged it to the decision a reviewer records. A shareable link reopens the same case. AI assists with language, registered rules determine simulated routing, and people retain clinical judgment.
        </p>
        <div className="mt-10 rounded-3xl border border-grid bg-terminal p-5 md:p-8">
          <p className="text-sm font-semibold text-[#b4372d]">Synthetic walkthrough · No clinical care</p>
          <h3 className="mt-3 text-2xl font-semibold text-cool">One answer, five visible handoffs.</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cool/80">Open a step to inspect this fixed fictional example. This explanation runs no AI, saves no patient record and makes no contact. The dated implementation states below are separate from this illustration.</p>
          <ol id="synthetic-walkthrough" className="mt-6 space-y-3">
            {SANDBOX_JOURNEY.map(item => (
              <li key={item.step}>
                <details open={item.step === '01'} className="rounded-2xl border border-grid bg-panel">
                  <summary className="min-h-12 cursor-pointer rounded-2xl px-5 py-5 text-cool marker:text-[#b4372d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b4372d]">
                    <span className="ml-2 text-sm font-semibold text-[#b4372d]">{item.step}</span>{' '}
                    <span className="ml-2 text-lg font-semibold">{item.title}</span>
                    <span className="mt-2 block text-base leading-relaxed text-cool/80">{item.body}</span>
                  </summary>
                  <p className="border-t border-grid px-5 py-5 text-base leading-relaxed text-cool/80">{item.detail}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-grid bg-terminal p-6">
            <h3 className="text-xl font-semibold text-cool">Choose the scale, then inspect a case.</h3>
            <p className="mt-4 text-base leading-relaxed text-cool/80">Replay 500, 2,500 or 5,000 synthetic check-ins across five fictional clinic days. Counts describe a simulation, not observed clinical performance or staffing savings.</p>
            <p className="mt-4 text-base leading-relaxed text-cool/80">The Evidence Flow and Decision Receipt expose source, extraction, unknowns, routing reason and the next human action.</p>
          </div>
          <dl className="divide-y divide-grid rounded-2xl border border-grid bg-terminal px-6">
            {RESPONSIBILITY_LAYERS.map(([label, detail]) => (
              <div key={label} className="py-4"><dt className="text-sm font-semibold text-cool">{label}</dt><dd className="mt-1 text-base leading-relaxed text-cool/80">{detail}</dd></div>
            ))}
          </dl>
        </div>
        <p className="mt-10 text-base leading-relaxed text-cool/80">The archived App baseline describes nine capabilities, grouped below by five surfaces. This is not a guarantee that every mode is currently enabled; see the recording-specific audio release and implementation states below.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {SANDBOX_CAPABILITIES.map(capability => (
            <article key={capability.label} className="rounded-2xl border border-grid bg-terminal p-6">
              <p className="text-sm font-semibold text-[#b4372d]">{capability.label}</p>
              <h3 className="mt-3 text-xl font-semibold text-cool">{capability.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-cool/80">{capability.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-alert/30 bg-alert/10 p-6">
          <p className="text-base leading-relaxed text-cool/80">Selected emergency phrases and identifier patterns are screened; supported generated-text paths check selected prescriptive wording. Missing required answers remain visible. These bounded safeguards are not a guarantee that all unsafe input is detected. AI capacity limits and fallbacks apply.</p>
          <a href={appHref('/sandbox')} className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-cool px-6 text-base font-medium text-terminal hover:bg-alert">Explore the published synthetic sandbox →</a>
        </div>
        <div className="mt-10 border-t border-grid pt-8">
          <h3 className="text-2xl font-semibold text-cool">What changed in App {APP_RELEASE.version}</h3>
          <dl className="mt-4 grid gap-5 text-base leading-relaxed md:grid-cols-2">
            <div><dt className="font-semibold text-cool">Medication schedules and risk assessments</dt><dd className="mt-2 text-cool/80">The controlled workspace records confirmed schedules against the patient’s local day and saves all ten risk inputs with the scoring version.</dd></div>
            <div><dt className="font-semibold text-cool">Alerts, messages and reports</dt><dd className="mt-2 text-cool/80">The team queue reconciles alerts on reconnect. A patient can explicitly mark a portal message as read. Reports and exports follow corrected or voided laboratory observations.</dd></div>
          </dl>
          <a href={`https://doi.org/${APP_RELEASE.doi}`} className="mt-5 inline-flex min-h-11 items-center font-semibold text-cool underline underline-offset-4">Cite this software release</a>
        </div>
        <aside id="local-candidate" aria-labelledby="lab-candidate-title" className="mt-10 scroll-mt-44 rounded-3xl border-2 border-dashed border-cool/40 bg-terminal p-6 md:scroll-mt-24 md:p-8">
          <p className="text-sm font-semibold text-cool">Implementation history · Updated {APP_RELEASE.date}</p>
          <h3 id="lab-candidate-title" className="mt-3 text-2xl font-semibold text-cool">What is deployed, what is inactive, what still needs approval.</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cool/80">A software archive, a deployment and clinical approval are different kinds of evidence. This dated summary is not a live service-status check or authorization for patient care.</p>
          <div data-testid="recorded-checkpoint" className="mt-6 rounded-2xl border border-grid bg-panel p-5">
            <p className="text-sm font-semibold text-signal">Recorded deployment checkpoint · 30 September 2026</p>
            <h4 className="mt-3 text-xl font-semibold text-cool">Laboratory submission recovery</h4>
            <dl className="mt-4 grid gap-5 text-base leading-relaxed md:grid-cols-2">
              <div><dt className="font-semibold text-cool">Collection and reports</dt><dd className="mt-2 text-cool/80">The controlled workspace keeps collection time. Patient-summary printouts label a missing classification “Not recorded”; CSV leaves it blank. Neither export assumes “Normal”.</dd></div>
              <div><dt className="font-semibold text-cool">Save, evaluate, then recover</dt><dd className="mt-2 text-cool/80">A saved result and pending evaluation are distinct. A prepared attempt supports recovery without resending the exam. Acknowledgment is not clinical review; cancellation does not erase a saved result.</dd></div>
            </dl>
            <p className="mt-4 text-base leading-relaxed text-cool/80">These are registered-workspace controls, not a public exam-submission service. Earlier submissions without a prepared attempt need their exact known identifier. This checkpoint does not create a new software archive.</p>
          </div>
          <div data-testid="deployment-expansion" className="mt-6 rounded-2xl border border-dashed border-cool/40 p-5">
            <p className="text-sm font-semibold text-[#b4372d]">Deployment expansion · Controlled evaluation only</p>
            <h4 className="mt-3 text-xl font-semibold text-cool">Recovery, ownership and visible pending work</h4>
            <dl className="mt-4 grid gap-5 text-base leading-relaxed md:grid-cols-2">
              <div><dt className="font-semibold text-cool">Recover the saved observation</dt><dd className="mt-2 text-cool/80">The deployed workspace supports receipted individual and batch vital/symptom submissions and recovery without resending observations. Periodic-scan recovery is implemented but remains disabled.</dd></div>
              <div><dt className="font-semibold text-cool">Show who can act</dt><dd className="mt-2 text-cool/80">Organization-scoped owner selection, recoverable reassignment requests and restricted exception views make unresolved work visible. A captured notification intent is not a sent message; the new transport remains inactive.</dd></div>
              <div><dt className="font-semibold text-cool">Trace the documented workflow</dt><dd className="mt-2 text-cool/80">Requests, laboratory source versions, human review records and contact documentation retain separate receipts and unresolved barriers. A documented step does not prove external delivery or completed care.</dd></div>
              <div><dt className="font-semibold text-cool">Education and notification preferences</dt><dd className="mt-2 text-cool/80">Education responses use recoverable, session-bound submissions. Notification preferences are updated through authenticated, serialized requests. A saved response is not a clinical assessment; a preference is not proof that a message was delivered.</dd></div>
              <div><dt className="font-semibold text-cool">Rehearse without the App</dt><dd className="mt-2 text-cool/80">Published Toolkit V3.4.1 is accompanied by offline readiness worksheets, handoff/contact logs and 12 synthetic training scenarios. Prepared material is not evidence of completed training or clinical adoption; prototype cards retain their stated distribution restrictions.</dd></div>
              <div><dt className="font-semibold text-cool">Listen to bounded synthetic demonstrations</dt><dd className="mt-2 text-cool/80">58 prerecorded clips have recording-specific authorization for synthetic sandbox playback, while preserving text simulation. Clinical script acceptance, automated source-to-transcript checks and release authorization are recorded separately. This is not human-listening certification or patient communication. Only verified immutable recordings play; changed or revoked recordings remain blocked.</dd></div>
            </dl>
          </div>
          <p className="mt-6 border-t border-grid pt-5 text-base leading-relaxed text-cool/80">Verification: synthetic authenticated integration checks passed in an isolated environment; hosted schema and read contracts were checked at deployment. Still gated: scheduled scans, external notification delivery and institution-specific operational approval. Script acceptance and synthetic audio release do not authorize real-patient use. Consult the publication section for the separately archived versions. No completed clinical cycle, real-world activation or validated outcome is claimed.</p>
        </aside>
      </div>
    </section>
  );
}

function OperationalClarifications() {
  return (
    <section id="operational-clarifications" className="border-b border-grid bg-panel">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="text-sm uppercase tracking-[0.2em] text-cool/75">Operational clarification</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">Same clinical goal. Explicit human responsibility.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ['Pharmacy at any tier', 'Community, ambulatory or remote pharmacists may participate when available. Define reconciliation, teaching, access, monitoring and recommendation roles without assuming prescribing authority.'],
            ['Recognize, assess, authorize', 'Trained observers raise concerns; qualified professionals assess them within scope. A title, certificate or software permission alone does not authorize medication changes or disposition.'],
            ['Referral with context', 'Distinguish a planned consultation, urgent assessment and advanced heart failure or inpatient evaluation. Use the local emergency route when needed without waiting for a routine referral.'],
            ['Prepare and rehearse', 'Four preparation steps, printable worksheets and 12 synthetic scenarios make coverage, communication and recovery gaps visible. Material prepared is not training delivered or clinical readiness.'],
          ].map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-grid bg-terminal p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cool/80">{description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="inline-flex min-h-11 items-center rounded-full bg-cool px-5 py-3 text-sm text-terminal" href="https://app.heartlandprotocol.org/guide#implementation-readiness">Explore local readiness and training</a>
          <a className="inline-flex min-h-11 items-center rounded-full border border-cool px-5 py-3 text-sm" href="https://guide.heartlandprotocol.org/readiness">Open the printable pocket reference</a>
        </div>
        <p className="mt-4 text-sm text-cool/75">Resource tier changes delivery support, not clinically indicated care. No patient pilot, institutional adoption or clinical outcome is demonstrated.</p>
      </div>
    </section>
  );
}

function ModuleDeepDives() {
  return (
    <section className="border-b border-grid bg-panel">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="mb-16">
          <p className="text-base uppercase tracking-[0.2em] text-cool/75">Deep dive</p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight text-cool">
            The protocol, module by module.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-cool/70">
            These summaries explain scope and questions for review. Links open educational tools, not treatment orders. Review the full versioned sources and current institutional guidance.
          </p>
        </div>

        <div className="space-y-16">
          {MODULES.map((m) => (
            <article
              key={m.number}
              id={m.slug}
              className="grid scroll-mt-24 grid-cols-1 gap-10 md:grid-cols-12"
            >
              <header className="md:col-span-4">
                <p className="text-base font-medium uppercase tracking-[0.2em] text-[#b4372d]">
                  Module {m.number}
                </p>
                <h3 className="mt-3 text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.15] tracking-tight text-cool">
                  {m.title}
                </h3>
                <p className="mt-4 text-sm font-medium text-signal">Educational overview</p>
                <p className="mt-5 text-base leading-relaxed text-cool/70">
                  {m.problem}
                </p>
              </header>

              <div className="md:col-span-8">
                <dl className="space-y-4">
                  {m.points.map((p) => (
                    <div
                      key={p.label}
                      className="rounded-xl border border-grid bg-terminal p-5"
                    >
                      <dt className="text-base font-medium uppercase tracking-[0.12em] text-cool">
                        {p.label}
                      </dt>
                      <dd className="mt-2 text-base leading-relaxed text-cool/80">
                        {p.detail}
                      </dd>
                    </div>
                  ))}
                </dl>

                <aside className="mt-6 rounded-xl border-l-4 border-alert bg-terminal-deep px-6 py-5">
                  <p className="text-base italic leading-relaxed text-cool/85">
                    {m.callout}
                  </p>
                </aside>

                <a
                  href={m.artifact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-[#b4372d] transition-colors hover:text-cool"
                >
                  {m.artifact.label}
                  <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tiers() {
  return (
    <section id="tiers" className="scroll-mt-32 border-b border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="mb-12">
          <p className="text-base uppercase tracking-[0.2em] text-cool/75">Implementation tiers</p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight text-cool">
            What can each team cover?
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-cool/80">
            A facility name or rural location cannot determine its tier. For each task and shift, record local coverage, a partner’s explicit agreement, a known gap or an unverified service.
            Patient risk and clinical urgency remain separate from the resources available.
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-cool/80">
            For example, a <a className="font-medium underline underline-offset-4" href="https://www.cms.gov/files/document/mln006400-information-critical-access-hospitals.pdf#page=15">Rural Emergency Hospital</a> can rehearse a transfer from observation and confirm who will provide outpatient follow-up. The exercise assumes no local acute inpatient unit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.tier}
              className="flex flex-col rounded-2xl border border-grid bg-panel p-6"
            >
              <p className="text-base font-medium uppercase tracking-[0.2em] text-[#b4372d]">
                {t.tier}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-cool">{t.profile}</h3>

              <dl className="my-6 flex-1 space-y-4 text-base text-cool/80">
                <TierRow label="Local resources">{t.foundation}</TierRow>
                <TierRow label="Synthetic rehearsal">{t.rehearsal}</TierRow>
                <TierRow label="Before activation">{t.gate}</TierRow>
              </dl>

              <div className="rounded-lg bg-terminal p-4">
                <p className="text-base font-medium uppercase tracking-[0.15em] text-cool/75">
                  Question to verify
                </p>
                <p className="mt-1 text-base text-cool">{t.question}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-cool/80">
          The <a className="font-medium underline underline-offset-4" href={appHref('/tier-selector')}>Tier Selector</a> summarizes eight self-reported categories using the lowest selected level.
          The result cannot verify readiness. Record what remains unknown and address any missing safety function at every tier.
        </p>
      </div>
    </section>
  );
}

function TierRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-base font-medium uppercase tracking-[0.12em] text-cool/75">
        {label}
      </dt>
      <dd className="mt-1 leading-relaxed">{children}</dd>
    </div>
  );
}

function ReadinessPlan() {
  return (
    <section id="readiness" className="scroll-mt-32 border-b border-grid bg-panel">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <p className="text-sm uppercase tracking-widest text-[#b4372d]">Local readiness</p>
        <h2 className="mt-4 text-3xl leading-tight text-cool">Rehearse a handoff in both directions.</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-cool/80">
          The sending team keeps responsibility until the recipient accepts the specific task. When advice returns, confirm who will act, who will contact the patient and how both teams will verify completion.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {READINESS_STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-grid bg-terminal p-6">
              <h3 className="text-xl font-semibold text-cool"><span className="text-[#b4372d]">0{index + 1}</span> · {step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-cool/80">{step.task}</p>
              <p className="mt-4 text-sm font-medium text-signal"><span className="sr-only">Suggested lead group </span>{step.owner}</p>
            </li>
          ))}
        </ol>
        <aside id="feasibility" aria-labelledby="feasibility-title" className="mt-8 scroll-mt-32 rounded-2xl border-l-4 border-signal bg-terminal px-6 py-7">
          <h3 id="feasibility-title" className="text-xl font-semibold text-cool">Proposed feasibility study</h3>
          <div className="mt-4 grid gap-6 text-base leading-relaxed text-cool/80 lg:grid-cols-3">
            <p><strong>After local approval.</strong> One or two rural sites and a regional partner could test the workflow for 90 days. No site participation or pilot results are claimed.</p>
            <p><strong>During the study.</strong> Pause unsafe activities and escalate concerns immediately. Review missed tasks and returned referrals weekly. Compare staff time, costs and feedback from patients, caregivers and staff monthly.</p>
            <p><strong>At day 90.</strong> Correct gaps and retest. Consider extending to 12 months in total only if agreed criteria are met and the sites approve. Feasibility findings cannot establish clinical benefit or validate the risk score.</p>
          </div>
        </aside>
        <Link href="/implementation#pilot" className="mt-4 inline-flex min-h-11 items-center font-medium text-signal-deep underline underline-offset-4">Try the fictional day 90 review →</Link>
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <section className="border-b border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-base uppercase tracking-[0.2em] text-cool/75">
              The ecosystem
            </p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight text-cool">
              A connected, open research ecosystem.
            </h2>
          </div>
          <p className="max-w-md text-base text-cool/70">
            Each resource has its own scope, version and readiness conditions. Explore the relevant documentation before considering adoption.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HEARTLAND_NETWORK.filter((s) => s.id !== 'home').map((site) => {
            const release = ECOSYSTEM_RELEASES[site.id];
            return (
              <article key={site.id} className="flex flex-col rounded-2xl border border-grid bg-panel p-6 transition-transform hover:-translate-y-0.5 hover:border-alert">
                <a href={site.url} className="group flex flex-1 flex-col">
                  <p className="text-base font-medium uppercase tracking-[0.2em] text-[#b4372d]">
                    {site.shortLabel}
                  </p>
                  <h3 className="mt-3 text-[17px] font-medium text-cool">{site.id === 'app' ? 'Clinical implementation companion' : site.label}</h3>
                  <p className="mt-3 text-base leading-relaxed text-cool/70">
                    {ECOSYSTEM_DESCRIPTIONS[site.id] ?? site.tagline}
                  </p>
                  <p className="mt-6 text-base text-cool/75 transition-colors group-hover:text-[#b4372d]">
                    {site.url.replace('https://', '')} →
                  </p>
                </a>
                {release && (
                  <p className="mt-4 border-t border-grid pt-4 text-sm leading-relaxed text-cool/70">
                    Archived release {release.version} ·{' '}
                    <a href={`https://doi.org/${release.doi}`} className="underline decoration-cool/30 underline-offset-4 transition-colors hover:text-[#b4372d]">
                      DOI {release.doi}
                    </a>
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="evidence" className="border-b border-grid bg-panel">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="grid gap-10 md:grid-cols-3">
          <header>
            <p className="text-sm uppercase tracking-widest text-[#b4372d]">Published records</p>
            <h2 className="mt-4 text-3xl leading-tight text-cool">One ecosystem. Distinct evidence.</h2>
            <p className="mt-5 text-base leading-relaxed text-cool/80">The peer-reviewed HEARTLAND technical report describes the framework. The toolkit and App have separate versioned archives. Publication, software testing and clinical validation are not interchangeable.</p>
            <p className="mt-5 text-base leading-relaxed text-cool/80">Clinical trials informing the framework did not evaluate the HEARTLAND App or its AI. Three companion systematic reviews address their own research questions.</p>
          </header>
          <div className="space-y-5 md:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <ResearchCard title="HEARTLAND article" subtitle="Cureus · peer-reviewed technical report" href="https://doi.org/10.7759/cureus.104817" note="Article DOI 10.7759/cureus.104817 · PMID 41948265. Not a clinical validation trial." />
              <ResearchCard title={`Rehearsal candidate ${CANDIDATE_VERSION}`} subtitle="Zenodo · synthetic exercises" href="https://doi.org/10.5281/zenodo.25370937" note="Version DOI 10.5281/zenodo.25370937. Site capacity, regional handoffs and proposed pilot design. Clinical review is pending." />
              <ResearchCard title="Toolkit V3.4.1" subtitle="Zenodo · versioned implementation material" href="https://doi.org/10.5281/zenodo.23076249" note="Version DOI 10.5281/zenodo.23076249. Separate from the journal article and software." />
              <ResearchCard title={`App ${APP_RELEASE.version}`} subtitle="Zenodo · published software" href={`https://doi.org/${APP_RELEASE.doi}`} note={`Version DOI ${APP_RELEASE.doi}. The archive contains the tagged source for this release.`} />
              <ResearchCard title="OSF project" subtitle="Project materials and collaboration" href={HEARTLAND_EXTERNAL_LINKS.osf} note="Check each file and its date; a project page is not itself a new validation study." />
              <ResearchCard title="GLP-1 RA · Systematic Review" subtitle="Cureus · PMID 42292722" href="https://doi.org/10.7759/cureus.110621" note="Meta-analysis across the heart failure spectrum." />
              <ResearchCard title="Remote Monitoring · Systematic Review" subtitle="Cureus · PMID 42164012" href="https://doi.org/10.7759/cureus.109198" note="Meta-analysis with trial sequential analysis." />
              <ResearchCard title="SGLT2 · Systematic Review" subtitle="Cureus · separate research publication" href="https://doi.org/10.7759/cureus.113025" note="Systematic review of early SGLT2 inhibitor initiation in acute heart failure." />
              <ResearchCard title="Software Heritage" subtitle="Historical site-source snapshot" href="https://archive.softwareheritage.org/swh:1:snp:b7570a1570f1c42c8282ad5a72b62d3a54f2baa8/" note="Immutable earlier snapshot of this site repository, not the current local changes." />
            </div>
            <div className="rounded-2xl border border-grid bg-terminal p-6">
              <h3 className="text-lg font-semibold text-cool">Cite the resource you used.</h3>
              <p className="mt-3 text-base leading-relaxed text-cool/80">
                <a className="font-medium underline underline-offset-4" href={`https://doi.org/${ATLAS_RELEASE.doi}`}>Atlas software {ATLAS_RELEASE.version}</a>{' '}
                adds a hospital map and rurality comparisons using the unchanged{' '}
                <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.21323595">county data from v0.2.0</a>.{' '}
                <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.19634990">All Atlas versions</a> ·{' '}
                <a className="underline underline-offset-4" href="https://doi.org/10.20944/preprints202611.2726.v1">Atlas study preprint v1</a>
              </p>
              <p className="mt-3 text-base leading-relaxed text-cool/80">Cite the rehearsal candidate for the site exercises, the article for the journal report, Toolkit V3.4.1 for its earlier files and the App {APP_RELEASE.version} DOI for that software baseline. The companion cards identify the separately archived Pocket Guide v0.2.2, Scoring v1.0.2, Synthetic v0.3.1 and FHIR v0.3.0 source releases. Toolkit V3.4.1, App {APP_RELEASE.version} and Pocket Guide v0.2.2 have separate published archives; a software archive is not evidence of clinical validation or a production deployment.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResearchCard({
  title,
  subtitle,
  href,
  note,
}: {
  title: string;
  subtitle: string;
  href: string;
  note: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-grid bg-terminal p-6 transition-transform hover:-translate-y-0.5 hover:border-alert"
    >
      <p className="text-base uppercase tracking-[0.2em] text-[#b4372d]">{title}</p>
      <p className="mt-2 text-base font-medium text-cool">{subtitle}</p>
      <p className="mt-3 text-base text-cool/75">{note}</p>
    </a>
  );
}

function Audience() {
  return (
    <section className="border-b border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="mb-12">
          <p className="text-base uppercase tracking-[0.2em] text-cool/75">
            Next step by role
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight text-cool">
            Where do you come in?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <AudienceCard
            role="Primary Care Provider"
            body="MD, DO, NP, or PA caring for heart failure patients in a rural or underserved setting."
            read="The protocol (60 min) + Module 2 (GDMT) quick-reference."
            doLabel="Review the pathway and its sources with your clinical team; use fictional cases for evaluation."
            href={appHref('/gdmt-pathway')}
            hrefLabel="Open GDMT pathway"
          />
          <AudienceCard
            role="Health-System Admin"
            body="Hospital leadership, nurse informatics, or implementation science lead."
            read="Module 8 and the Tier Selector resource profiles."
            doLabel="Map staffing, training, privacy and review responsibilities before planning an evaluation."
            href={appHref('/tier-selector')}
            hrefLabel="Open tier selector"
          />
          <AudienceCard
            role="Researcher"
            body="Epidemiologist, implementation scientist, biostatistician, or trainee."
            read="The full protocol in Zenodo + the REDCap instrument template."
            doLabel="Propose a validation study. The risk score awaits prospective cohort data."
            href={HEARTLAND_EXTERNAL_LINKS.osf}
            hrefLabel="Open OSF collaboration"
          />
        </div>
      </div>
    </section>
  );
}

function AudienceCard({
  role,
  body,
  read,
  doLabel,
  href,
  hrefLabel,
}: {
  role: string;
  body: string;
  read: string;
  doLabel: string;
  href: string;
  hrefLabel: string;
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-grid bg-panel p-6">
      <p className="text-base font-medium uppercase tracking-[0.2em] text-[#b4372d]">
        {role}
      </p>
      <p className="mt-3 text-base text-cool/70 leading-relaxed">{body}</p>

      <dl className="mt-6 space-y-4 text-base">
        <div>
          <dt className="text-base font-medium uppercase tracking-[0.12em] text-cool/75">
            Read
          </dt>
          <dd className="mt-1 text-cool/80 leading-relaxed">{read}</dd>
        </div>
        <div>
          <dt className="text-base font-medium uppercase tracking-[0.12em] text-cool/75">
            Do
          </dt>
          <dd className="mt-1 text-cool/80 leading-relaxed">{doLabel}</dd>
        </div>
      </dl>

      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-[#b4372d] transition-colors hover:text-cool"
      >
        {hrefLabel}
        <span>→</span>
      </a>
    </div>
  );
}

function Author() {
  return (
    <section className="border-b border-grid bg-panel">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-base uppercase tracking-[0.2em] text-cool/75">Author</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight text-cool">
              Vicky Muller Ferreira, <span className="text-cool/75">MD</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cool/70">
              Independent clinical researcher. Sole author and architect of the
              HEARTLAND Protocol. Dedicated to extending evidence-based heart failure
              care to underserved rural communities across the United States.
            </p>
          </div>

          <div className="md:col-span-7">
            <ul className="space-y-4 text-base text-cool/85">
              <li className="flex flex-wrap items-baseline gap-3">
                <span className="text-base uppercase tracking-[0.18em] text-cool/75">
                  ORCID
                </span>
                <a
                  href={HEARTLAND_EXTERNAL_LINKS.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 max-w-full items-center break-all hover:text-[#b4372d]"
                >
                  0009-0009-1099-5690 ↗
                </a>
              </li>
              <li className="flex flex-wrap items-baseline gap-3">
                <span className="text-base uppercase tracking-[0.18em] text-cool/75">
                  Email
                </span>
                <a href={HEARTLAND_EXTERNAL_LINKS.email} className="inline-flex min-h-11 max-w-full items-center break-all hover:text-[#b4372d]">
                  vickymuller@heartlandprotocol.org
                </a>
              </li>
              <li className="flex flex-wrap items-baseline gap-3">
                <span className="text-base uppercase tracking-[0.18em] text-cool/75">
                  Source
                </span>
                <a
                  href={HEARTLAND_EXTERNAL_LINKS.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 max-w-full items-center break-all hover:text-[#b4372d]"
                >
                  github.com/vickymuller-md ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Disclaimer() {
  return (
    <section className="border-b border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <aside className="rounded-2xl border border-grid bg-panel p-7">
            <p className="text-base uppercase tracking-[0.2em] text-[#b4372d]">
              Implementation support
            </p>
            <p className="mt-3 text-base leading-relaxed text-cool/80">
              The protocol and companion tools provide educational implementation
              support for licensed professionals. This release does not establish FDA
              clearance or authorization, resolve medical-device classification, replace
              clinical judgment, or supersede institutional policy. Public demonstrations
              use fictional scenarios; authenticated workspaces remain controlled evaluation only.
            </p>
          </aside>

          <aside className="rounded-2xl border border-grid bg-panel p-7">
            <p className="text-base uppercase tracking-[0.2em] text-[#b4372d]">
              Framework validation status
            </p>
            <p className="mt-3 text-base leading-relaxed text-cool/80">
              The HEARTLAND Risk Stratification Framework is a proposed pragmatic
              heuristic designed to supplement — not replace — validated prognostic
              instruments such as MAGGIC or SHFM. It has not yet been prospectively
              validated against clinical outcomes data. Formal registry-based validation
              is a defined research objective.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="bg-cool text-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <ClosingCard
            title="Read"
            body="The versioned eight-module implementation toolkit. The peer-reviewed article is a separate publication."
            ctaLabel="Access on Zenodo"
            ctaHref="https://doi.org/10.5281/zenodo.23076249"
          />
          <ClosingCard
            title="Explore"
            body="Run a fictional clinic day end to end. Inspect the displayed source, registered rule, draft, handoff, and human checkpoint."
            ctaLabel="Open the synthetic sandbox"
            ctaHref={appHref('/sandbox')}
          />
          <ClosingCard
            title="Cite"
            body="Cite the specific article, toolkit or software version actually used. Their records are not interchangeable."
            ctaLabel="View publication records"
            ctaHref="#evidence"
          />
        </div>
      </div>
    </section>
  );
}

function ClosingCard({
  title,
  body,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const external = ctaHref.startsWith('http');
  return (
    <div className="rounded-2xl bg-terminal/5 p-7 ring-1 ring-terminal/20">
      <p className="text-base uppercase tracking-[0.2em] text-terminal/60">{title}</p>
      <p className="mt-4 text-base leading-relaxed text-terminal/90">{body}</p>
      <a
        href={ctaHref}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-alert px-5 py-2.5 text-base font-medium text-cool transition-colors hover:bg-terminal"
      >
        {ctaLabel}
        <span>→</span>
      </a>
    </div>
  );
}
