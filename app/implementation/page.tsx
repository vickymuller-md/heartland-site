import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { CANDIDATE_VERSION, MATERIALS } from './materials';
import { CoverageExercise, WorkloadExercise } from './rehearsal';

const title = 'Rehearse a rural handoff';
const description = `Use synthetic cases to check eight functions, compare staffing by role and discuss a proposed pilot. Candidate ${CANDIDATE_VERSION} is pending clinical review.`;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/implementation' },
  openGraph: { title, description, url: '/implementation', type: 'website' },
  twitter: { card: 'summary', title, description },
};

const steps = [
  ['capacity', 'Check coverage'],
  ['handoff', 'Trace the handoff'],
  ['workload', 'Test staffing'],
  ['pilot', 'Review the pilot'],
  ['resources', 'Get materials'],
];

const handoff = [
  ['A message arrives while the specialist is away.', 'Who owns the request?',
    'The sender keeps it until someone accepts the task. Record the deadline and use the agreed backup route if the deadline passes. Delivery alone leaves the request open.'],
  ['The clinic gets no answer on the phone.', 'What goes in the log?',
    'Log an attempt. Keep contact open, assign the next attempt and follow the agreed escalation plan. Do not count a completed call.'],
  ['A covering specialist accepts the consultation.', 'What has changed hands?',
    'Only the consultation. Confirm its scope and due time. The local team keeps responsibility for contact and every other task it has yet to transfer.'],
  ['Advice returns during an outage.', 'What still needs to happen?',
    'Log the advice on paper, confirm the local role taking each next step and reconcile the record when access returns. Keep communication open until the fictional patient or caregiver receives the plan.'],
];

const link = 'inline-flex min-h-11 items-center gap-2 font-medium text-signal-deep underline decoration-signal/60 underline-offset-4 hover:decoration-2';
const section = 'mx-auto grid max-w-[1200px] items-start gap-8 px-5 py-14 sm:px-6 lg:grid-cols-[4fr_6fr] lg:gap-16 lg:py-20';
const prose = 'mt-4 text-base leading-relaxed text-cool/85';

function Heading({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <>
      <p className="hidden border-b border-signal pb-2 font-semibold text-signal-deep print:block">HEARTLAND {CANDIDATE_VERSION} &nbsp; / &nbsp; Synthetic rehearsal only &nbsp; / &nbsp; Pending clinical review</p>
      <p className="text-sm font-semibold text-[#b4372d]">0{step} &nbsp; / &nbsp; {steps[step - 1][1]}</p>
      <h2 id={`${steps[step - 1][0]}-title`} className="mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] tracking-tight">{children}</h2>
    </>
  );
}

function Intro() {
  return (
    <div className="border-b border-grid print:hidden">
      <div className="mx-auto max-w-[1200px] px-5 pb-6 pt-8 sm:px-6 lg:pt-14">
        <div className="grid gap-9 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-sm font-medium leading-relaxed text-signal-deep">Candidate {CANDIDATE_VERSION} · Pending clinical review</p>
            <h1 className="mt-5 max-w-2xl text-[clamp(2.6rem,6.1vw,5.25rem)] leading-[1.04] tracking-tight">
              Who takes the <span className="font-display italic text-[#b4372d]">next call?</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cool/85">
              A rural clinic needs advice about medication access. The specialist is away and the patient does not answer. Rehearse the handoff with a partner and find the work that still needs an owner.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#capacity" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-cool px-6 py-3 font-medium text-panel hover:bg-signal-deep">Start the exercise <ArrowDown size={18} aria-hidden /></a>
              <a href="#resources" className={link}>Get all seven materials</a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-cool/80">
              Synthetic data only. Use fictional roles. Do not enter personal details or contact a real service.
              <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25370937">Cite this release candidate</a> or consult the separate <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.23076249">published Toolkit V3.4.1</a>.
            </p>
          </div>
          <figure className="rounded-3xl bg-cool p-6 text-terminal sm:p-9">
            <figcaption className="text-sm font-medium text-terminal/85">Fictional clinic · One month of follow-up</figcaption>
            <p className="mt-5 text-2xl leading-snug">The clinic has enough hours in total. Does the nurse?</p>
            <dl className="mt-7 space-y-6">
              {[
                { role: 'All roles', need: 17.85, available: 18 },
                { role: 'Nurse', need: 10.9, available: 9 },
              ].map(({ role, need, available }) => (
                <div key={role}>
                  <dt className="font-medium">{role}</dt>
                  <dd className="mt-1 text-sm tabular-nums text-terminal/90">
                    {need} h needed · {available} h available
                    <div aria-hidden="true" className="mt-3 flex h-3 overflow-hidden rounded-full bg-panel/25">
                      <div className="bg-[#a4dfc8]" style={{ width: `${100 * Math.min(need, available) / 18}%` }} />
                      {need > available && <div className="bg-alert" style={{ width: `${100 * (need - available) / 18}%` }} />}
                    </div>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 border-t border-panel/25 pt-5 text-sm leading-relaxed"><strong className="text-[#ffb4a4]">1.9 nursing hours uncovered.</strong> Compare the impact of an absence in <a href="#workload" className="underline underline-offset-4 focus-visible:outline-white">step 3</a>.</p>
          </figure>
        </div>
        <nav aria-label="Rehearsal steps" className="mt-10 grid grid-cols-2 gap-x-4 border-t border-grid pt-3 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map(([id, label], i) => <a key={id} href={`#${id}`} className="flex min-h-12 items-center gap-2 text-sm font-medium hover:underline"><span className="text-[#b4372d]">0{i + 1}</span>{label}</a>)}
        </nav>
      </div>
    </div>
  );
}

export default function ImplementationPage() {
  return (
    <div className="implementation-guide">
      <Intro />
      <noscript><p className="mx-auto max-w-[1200px] p-6">For an offline exercise, use the <a className={link} href="#resources">worksheets and workbook</a>. Interactive counts and staffing comparisons require JavaScript.</p></noscript>
      <section id="capacity" aria-labelledby="capacity-title" className="border-b border-grid bg-panel">
        <div className={section}>
          <div>
            <Heading step={1}>Check eight functions for the same shift.</Heading>
            <p className={prose}>Give two reviewers the same fictional schedule and partner agreements. Work independently first. On separate worksheets, record the evidence, interval, primary role and backup. Then compare disagreements.</p>
            <p className={prose}>Try a partner that accepts daytime calls. Mark daytime coverage P. If there is no evidence for nights, mark the night shift U. Change it to G only if the team confirms no route exists.</p>
            <p className={prose}>A critical gap blocks the affected task at any tier. Keep the <Link className="underline underline-offset-4" href="/#tiers">resource profile</Link> separate from this check. Repeat it when coverage changes.</p>
            <a className={`${link} mt-4`} href={MATERIALS.sheets.href}>Open the worksheets · PDF <ArrowUpRight size={16} aria-hidden /></a>
          </div>
          <CoverageExercise />
        </div>
      </section>
      <section id="handoff" aria-labelledby="handoff-title" className="border-b border-grid">
        <div className={section}>
          <div>
            <Heading step={2}>Follow the request until the plan returns.</Heading>
            <p className={prose}>Assign a sender, a receiver and an observer. Combine S01, S09, S11 and S12. At each event, name the owner, deadline and fallback before opening the answer.</p>
            <p className={prose}>Use pages 2–3 to record what each team demonstrated, what needed prompting and what remains untested. Pause a failed safety step, correct it and repeat the exercise with an observer.</p>
            <a className={`${link} mt-4`} href={MATERIALS.training.href} download>Download the training pack · Markdown <Download size={16} aria-hidden /></a>
            <aside aria-labelledby="record-trace" className="mt-6 border-t border-grid pt-5 print:mt-1 print:pt-1">
              <h3 id="record-trace" className="font-semibold">Compare records for SYN-01</h3>
              <p className="mt-3 text-sm leading-relaxed text-cool/85">
                Open the <a className="underline underline-offset-4" href="https://synthetic.heartlandprotocol.org/#handoff">synthetic handoff</a>.
                Trace the accepted task and the work still open in <a className="underline underline-offset-4" href="https://redcap.heartlandprotocol.org/#coverage">REDCap fields</a> and <a className="underline underline-offset-4" href="https://fhir.heartlandprotocol.org/#coverage">FHIR examples</a>.
                Compare them manually. There is no automatic import.
              </p>
            </aside>
          </div>
          <ol className="divide-y divide-grid rounded-2xl border border-grid bg-panel px-5 sm:px-7">
            {handoff.map(([event, question, answer], i) => (
              <li key={event} className="py-5">
                <p className="flex gap-3 font-medium leading-relaxed"><span aria-hidden className="text-signal">0{i + 1}</span>{event}</p>
                <details className="mt-1">
                  <summary className="cursor-pointer py-3 text-signal-deep underline underline-offset-4 marker:text-[#b4372d]">{question}</summary>
                  <p className="pb-2 leading-relaxed text-cool/85">{answer}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="workload" aria-labelledby="workload-title" className="border-b border-grid bg-panel">
        <div className={section}>
          <div>
            <Heading step={3}>Where does the shift run short?</Heading>
            <p className={prose}>The base month excludes meetings and supervision. Compare each role with its protected hours. Add the shortfalls across roles, even when the clinic has spare time elsewhere.</p>
            <p className={prose}>On page 4, record the work displaced by an absence. In the workbook, adjust <strong>Tasks</strong> and <strong>Staff</strong> first. Test the absence on <strong>Coverage</strong>. Count backup hours only after confirmation on Staff.</p>
            <p className={prose}>Review startup and ongoing costs on <strong>Funding</strong>. Begin with zero new collections. Compare the two sections of <strong>Summary</strong> separately to avoid counting hours twice.</p>
            <a className={`${link} mt-4`} href={MATERIALS.workbook.href} download>Download the workbook · XLSX <Download size={16} aria-hidden /></a>
          </div>
          <WorkloadExercise />
        </div>
      </section>
      <section id="pilot" aria-labelledby="pilot-title" className="border-b border-grid">
        <div className={section}>
          <div>
            <Heading step={4}>What would justify continuing at day 90?</Heading>
            <p className={prose}>With separate authorization, one or two rural sites and a regional partner could study feasibility for 90 days. This is a proposal. No recruitment, participation or pilot results are claimed.</p>
            <p className={prose}>Before starting, agree on minimum counts and targets for two consecutive monthly reviews. Include missed work in the denominator. Zero due means the measure is unevaluable.</p>
            <p className={prose}>On page 5, record patient, caregiver and staff feedback, disagreements, responsible roles and the next review. Feasibility cannot establish clinical benefit or validate the risk score.</p>
            <a className={`${link} mt-4`} href={MATERIALS.pilot.href} download>Download the pilot guide · Markdown <Download size={16} aria-hidden /></a>
          </div>
          <div>
            <div className="rounded-2xl border border-grid bg-panel p-6">
              <h3 className="text-lg font-semibold">Would three perfect returns be enough?</h3>
              <p className={prose}>Assume a fictional minimum of five referrals due in each month and a return target of four in five. These numbers are illustrative.</p>
              <dl className="mt-5 grid grid-cols-2 divide-x divide-grid border-y border-grid py-4">
                {['4 of 5', '3 of 3'].map((result, i) => <div key={result} className={i ? 'pl-5' : 'pr-2'}><dt className="text-sm text-cool/80">Month {i + 2}</dt><dd className="mt-2 text-2xl font-semibold">{result} <span className="block text-sm font-normal">returned</span></dd></div>)}
              </dl>
              <details className="mt-2">
                <summary className="cursor-pointer py-3 font-medium text-signal-deep underline underline-offset-4">Compare your decision</summary>
                <p className="leading-relaxed">Adapt the design or seek permission to observe longer. Month 3 has too few referrals. Pooling the months would hide the shortfall.</p>
              </details>
            </div>
            <dl className="mt-6 space-y-4 leading-relaxed">
              <div><dt className="font-semibold text-[#b4372d]">Pause immediately</dt><dd>Stop affected work for an unowned safety task or unsafe escalation. Follow local policy, correct the failure and retest.</dd></div>
              <div><dt className="font-semibold">Adapt and review again</dt><dd>Resolve missing evidence, workload or funding gaps, missed targets and barriers raised by participants.</dd></div>
              <div><dt className="font-semibold text-signal-deep">Consider continuation</dt><dd>Only after all agreed conditions are met, including verified backup, funded time, observed rehearsals, returned plans and safety review, may sites authorize an extension to 12 months in total.</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section id="resources" aria-labelledby="resources-title" className="bg-panel">
        <div className={section}>
          <div>
            <Heading step={5}>Take the exercise offline.</Heading>
            <p className="mt-4 text-sm font-medium leading-relaxed text-signal-deep">Candidate {CANDIDATE_VERSION} · Pending clinical review</p>
            <p className={prose}>Start with the overview and keep the seven files together. Use a PDF reader for the worksheets, a spreadsheet editor for the workbook and a text editor for Markdown files.</p>
            <p className={prose}>Synthetic exercises only. These materials authorize no patient care, study recruitment, billing or sharing of real data.</p>
            <div className="mt-5 flex flex-col items-start">
              <a className={link} href="https://app.heartlandprotocol.org/guide#implementation-readiness">App training guide <ArrowUpRight size={16} aria-hidden /></a>
              <a className={link} href="https://guide.heartlandprotocol.org/readiness#resources">Pocket preparation materials <ArrowUpRight size={16} aria-hidden /></a>
              <Link className={link} href="/#evidence">Published editions and evidence</Link>
            </div>
            <p className={prose}>
              Use the <a className="underline underline-offset-4" href="https://atlas.heartlandprotocol.org/about#local-planning">Atlas for local planning</a> to discuss travel and access. Verify actual service hours separately.
              The <a className="underline underline-offset-4" href="https://scoring.heartlandprotocol.org/#calculator">risk calculator</a> illustrates a fictional case. It cannot assess staffing or site readiness.
            </p>
          </div>
          <ul className="divide-y divide-grid border-y border-grid">
            {Object.values(MATERIALS).map(item => {
              const download = item.format === 'Markdown' || item.format === 'XLSX';
              const Icon = download ? Download : ArrowUpRight;
              return (
                <li key={item.href}>
                  <a href={item.href} download={download} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5">
                    <div>
                      <span className="font-semibold group-hover:underline"><span className="sr-only">{download ? 'Download' : 'Open'} </span>{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-cool/80">{item.use}</span>
                    </div>
                    <span className="flex items-center gap-2 text-xs font-semibold text-signal-deep">{item.format}<Icon size={16} aria-hidden /></span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
