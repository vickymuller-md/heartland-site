'use client';

import { useState } from 'react';

const functions = [
  ['Risk assessment', 'Who checks the discharge record for missing inputs?'],
  ['Medication review and access', 'Who can review the plan and verify access to medicines?'],
  ['Monitoring', 'Who checks the paper log when the connection fails?'],
  ['Discharge education', 'Who checks understanding in the preferred language?'],
  ['Follow-up and laboratory review', 'Who follows a missed call or an outstanding result?'],
  ['Staffing and cover', 'Which backup has accepted this shift?'],
  ['Community support', 'Who has confirmed a ride to the next visit?'],
  ['Financial access', 'What help is available if the usual coverage falls through?'],
] as const;

const states = { U: 'Unverified', L: 'Local', P: 'Partner', G: 'Gap' } as const;
type State = keyof typeof states;
const blank = () => functions.map((): State => 'U');

export function CoverageExercise() {
  const [ratings, setRatings] = useState(blank);
  const count = (code: State) => ratings.filter(value => value === code).length;
  return (
    <fieldset className="min-w-0">
      <legend className="text-lg font-semibold">Coverage for one fictional shift</legend>
      <p id="rating-guide" className="mt-2 text-sm leading-relaxed text-cool/80">
        Choose Local for demonstrated coverage or Partner for a task explicitly accepted for this shift.
        A known gap differs from an unverified service. Leave missing evidence unverified.
      </p>
      <ol className="mt-5 divide-y divide-grid border-y border-grid">
        {functions.map(([label, question], index) => (
          <li key={label} className="grid items-center gap-3 py-4 sm:grid-cols-[1fr_11rem]">
            <div>
              <label className="font-medium" htmlFor={`rating-${index}`}>{label}</label>
              <p id={`question-${index}`} className="mt-1 text-sm leading-relaxed text-cool/80">{question}</p>
            </div>
            <select
              id={`rating-${index}`}
              aria-describedby={`question-${index} rating-guide`}
              value={ratings[index]}
              onChange={event => {
                const value = event.target.value as State;
                setRatings(previous => previous.map((item, i) => i === index ? value : item));
              }}
              className="min-h-12 rounded-xl border border-cool/55 bg-panel px-3 text-base text-cool"
            >
              {Object.entries(states).map(([key, label]) => <option key={key} value={key}>{key} · {label}</option>)}
            </select>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 rounded-xl bg-terminal p-4">
        <p role="status" aria-atomic="true" className="font-medium tabular-nums">
          Gaps {count('G')} · Unverified {count('U')} · Local {count('L')} · Partner {count('P')}
        </p>
        <button type="button" onClick={() => setRatings(blank())} className="min-h-11 cursor-pointer text-sm font-medium underline underline-offset-4">
          Reset all eight
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-cool/80">
        Record each gap, owner and next check on page 1. These counts cannot assign a tier or determine readiness.
        This exercise keeps selections in page memory only.
      </p>
    </fieldset>
  );
}

// The workbook's T1 example, expressed in hundredths of an hour to keep totals exact.
const roles = [
  { name: 'Nurse', required: 1090, protected: 900, extra: 50, absence: 100 },
  { name: 'Prescriber', required: 340, protected: 500, extra: 75, absence: 0 },
  { name: 'Coordinator', required: 355, protected: 400, extra: 50, absence: 0 },
];
const scenarios = [
  { label: 'Base month', extra: false, cover: false,
    note: 'The clinic has 18 hours for 17.85 hours of work. Spare time in other roles cannot cover the nursing gap.' },
  { label: 'One hour absent', extra: true, cover: false,
    note: 'Add half an hour of meetings per role and 15 minutes of prescriber supervision. Remove one nursing hour. An unconfirmed backup adds no time.' },
  { label: 'Confirmed backup', extra: true, cover: true,
    note: 'Keep meetings and supervision. A qualified backup accepts the missing nursing hour. The clinic still needs more nursing and coordination time.' },
];
const hours = (value: number) => (value / 100).toFixed(2);

export function WorkloadExercise() {
  const [selected, setSelected] = useState(0);
  const scenario = scenarios[selected];
  const rows = roles.map(role => {
    const required = role.required + (scenario.extra ? role.extra : 0);
    const available = role.protected - (scenario.extra && !scenario.cover ? role.absence : 0);
    return { name: role.name, required, available, gap: Math.max(required - available, 0) };
  });
  const sum = (field: 'required' | 'available' | 'gap') => rows.reduce((total, row) => total + row[field], 0);
  return (
    <div>
      <fieldset>
        <legend className="font-semibold">Compare three fictional months at a Tier 1 clinic</legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {scenarios.map(({ label }, i) => (
            <label key={label} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-cool/45 bg-panel px-3 py-2 text-sm font-medium has-checked:border-cool has-checked:bg-cool has-checked:text-panel has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#b4372d]">
              <input type="radio" name="month" value={i} checked={i === selected} onChange={() => setSelected(i)} className="size-4 shrink-0 accent-signal" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <table className="mt-6 w-full text-right text-[0.8125rem] tabular-nums sm:text-base">
        <caption className="pb-3 text-left text-sm font-medium text-cool/80">Monthly hours by role · {scenario.label}</caption>
        <thead>
          <tr className="border-y border-grid text-xs sm:text-sm">
            <th scope="col" className="py-3 text-left">Role</th>
            <th scope="col">Needed</th><th scope="col">Available</th><th scope="col">Gap</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.name} className="border-b border-grid">
              <th scope="row" className="py-4 text-left font-medium">{row.name}</th>
              <td>{hours(row.required)}</td><td>{hours(row.available)}</td>
              <td className={row.gap ? 'font-bold text-[#b4372d]' : ''}>{hours(row.gap)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="font-bold">
            <th scope="row" className="py-4 text-left">All roles</th>
            <td>{hours(sum('required'))}</td><td>{hours(sum('available'))}</td><td>{hours(sum('gap'))}</td>
          </tr>
        </tfoot>
      </table>
      <div role="status" aria-atomic="true" className="rounded-xl border-l-4 border-signal bg-terminal p-5">
        <p className="font-semibold">{hours(sum('gap'))} hours uncovered across roles</p>
        <p className="mt-2 text-sm leading-relaxed">{scenario.note}</p>
      </div>
    </div>
  );
}
