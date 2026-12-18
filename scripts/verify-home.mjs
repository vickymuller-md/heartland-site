import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Run after the normal Next build. No requests, credentials or source-string checks.
const root = fileURLToPath(new URL('../', import.meta.url));
// Next can move prerendered pages into the platform output before postbuild.
const rendered = globSync(['.next/**/*.html', '.vercel/output/**/*.html'], { cwd: root })
  .filter(file => !file.includes('/cache/') && !file.includes('/node_modules/'));
function pagePath(route) {
  const names = route === '/' ? ['index.html', 'page.html'] : ['implementation.html', 'implementation/index.html', 'implementation/page.html'];
  const paths = rendered.filter(file => names.some(name => file.endsWith('/' + name)));
  const canonical = 'https://heartlandprotocol.org' + route;
  const match = paths.find(file => {
    const path = root + file;
    if (!existsSync(path)) return false;
    const link = readFileSync(path, 'utf8').match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    return link && new URL(link).href === canonical;
  });
  assert.ok(match, `Missing rendered ${route}. HTML outputs: ${rendered.slice(0, 20).join(', ')}`);
  return root + match;
}
const path = pagePath('/');
const html = readFileSync(path, 'utf8'); // Missing output is a failure, never a skip.
const stripScripts = source => source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<!--[^]*?-->/g, '');
const visible = stripScripts(html);
const textOf = value => value.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const text = textOf(visible);
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }
function section(id, tag = 'section', source = visible) {
  const match = source.match(new RegExp(`<${tag}\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)<\\/${tag}>`));
  assert.ok(match, `Missing rendered ${tag} #${id}`);
  return match[1];
}

check(/<!DOCTYPE html>/i.test(html), 'Expected generated HTML, not source or an error payload');
for (const label of ['Published release · v1.11.0', 'Synthetic walkthrough · No clinical care', 'Recorded deployment checkpoint · 30 September 2026', 'Deployment expansion · Controlled evaluation only']) {
  check(text.includes(label), `Missing explicit state: ${label}`);
}
const walkthrough = section('synthetic-walkthrough', 'ol');
const summaries = [...walkthrough.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g)].map(match => textOf(match[1]));
check(summaries.length === 5, 'Walkthrough must contain five native disclosures');
['Collection', 'Record', 'Signal', 'Human review', 'Documented outcome'].forEach((title, index) => {
  check(summaries[index]?.includes(title), `Step ${index + 1}: ${title}`);
});
const candidate = section('local-candidate', 'aside');
for (const label of ['Laboratory submission recovery', 'not a public exam-submission service', 'Not recorded', 'Acknowledgment is not clinical review', 'new transport remains inactive', 'Published Toolkit V3.4.1', '12 synthetic training scenarios', '58 prerecorded clips', 'preserving text simulation', 'not human-listening certification or patient communication', 'changed or revoked recordings remain blocked', 'not a live service-status check', 'Still gated: scheduled scans']) {
  check(textOf(candidate).includes(label), `Candidate boundary missing: ${label}`);
}
check(!/<(?:a|button|form|input|audio|video|iframe)\b/i.test(candidate), 'Candidate must not offer an operational control');
check(candidate.indexOf('Recorded deployment checkpoint') < candidate.indexOf('Deployment expansion · Controlled evaluation only'), 'Laboratory history and deployment expansion must remain separate and ordered');
check(!text.includes('laboratory recovery changes that are not deployed'), 'Do not relabel the recorded lab checkpoint as undeployed');
check(!text.includes('laboratory recovery candidate below'), 'Walkthrough must not relabel the recorded lab checkpoint as a candidate');
for (const label of ['Periodic-scan recovery is implemented but remains disabled', 'synthetic authenticated integration checks passed in an isolated environment', 'Trace the documented workflow', 'Education and notification preferences']) {
  check(textOf(candidate).includes(label), `Deployment qualification missing: ${label}`);
}
check(!text.includes('Local candidate · Not deployed') && !text.includes('Local candidate not deployed'), 'Deployed controls must not remain labelled local-only');
check(!/<(?:form|input|audio|iframe)\b/i.test(walkthrough), 'Explanatory flow must not collect or transmit data');
check(text.includes('No real contact, delivery or clinical benefit is demonstrated'), 'Missing synthetic outcome limit');
for (const label of ['AI language', 'Registered rules', 'Human review', 'Optional voice']) {
  check(text.includes(label), `Missing responsibility: ${label}`);
}
for (const doi of ['10.7759/cureus.104817', '10.5281/zenodo.23076249', '10.5281/zenodo.24404128']) {
  check(visible.includes(`href="https://doi.org/${doi}"`), `Missing exact publication link: ${doi}`);
}
check(text.includes('Toolkit V3.4.1') && text.includes('App v1.11.0'), 'Toolkit and App versions must be distinct');
check(!/Toolkit V3\.4(?!\.1)|23073640/.test(visible), 'Header, metadata and footer must also reference the successor Toolkit');
check(!/Toolkit V3\.3|App v1\.9\.0|audio hold/.test(text) && !/19101219|22233054|19634993/.test(visible), 'Superseded release labels and links must not remain on the current home');
check(text.includes('nine capabilities'), 'Capability count must match the App landing');
check(!visible.includes('23076550') && !text.includes('App v1.10.1'), 'The software archive must point to the current version');
check(text.includes('Medication schedules and risk assessments') && text.includes('Alerts, messages and reports'), 'The new software workflows must be described');
const operational = textOf(section('operational-clarifications'));
for (const label of ['Pharmacy at any tier', 'Recognize, assess, authorize', 'Referral with context', '12 synthetic scenarios', 'not training delivered or clinical readiness', 'Resource tier changes delivery support, not clinically indicated care']) {
  check(operational.includes(label), `Operational clarification missing: ${label}`);
}
check(visible.includes('href="https://app.heartlandprotocol.org/guide#implementation-readiness"'), 'Missing public training guide');
check(visible.includes('href="https://guide.heartlandprotocol.org/readiness"'), 'Missing printable pocket preparation page');
const tiers = section('tiers');
const profiles = [...tiers.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map(match => textOf(match[1]));
assert.deepEqual(profiles, ['Paper and telephone', 'Digital and paper records', 'Regional coordination'], 'Tier titles must describe service capabilities without assigning facilities');
check(text.includes('Clinical implementation companion') && text.includes('without assuming extra revenue'), 'Missing educational scope or funding boundary');
check(text.includes('cannot establish eligibility to bill Medicare for remote patient monitoring'), 'Analog contact must not imply billing eligibility');
for (const label of ['facility name or rural location cannot determine its tier', 'Patient risk and clinical urgency remain separate', 'Rural Emergency Hospital', 'no local acute inpatient unit', 'eight self-reported categories', 'lowest selected level', 'cannot verify readiness']) {
  check(textOf(tiers).includes(label), `Capability boundary missing: ${label}`);
}
check(tiers.includes('href="https://app.heartlandprotocol.org/tier-selector?'), 'Missing tier profile self-assessment');
const readiness = section('readiness');
for (const label of ['until the recipient accepts the specific task', 'when advice returns', 'patients, caregivers and staff', 'protected hours', 'minimum observations and progression criteria']) {
  check(textOf(readiness).toLowerCase().includes(label), `Local preparation missing: ${label}`);
}
const feasibility = section('feasibility', 'aside');
check(readiness.includes(feasibility), 'Proposed study must remain in the readiness section');
for (const label of ['Proposed feasibility study', 'After local approval', '90 days', 'No site participation or pilot results are claimed', 'Pause unsafe activities', '12 months in total only if agreed criteria are met and the sites approve', 'cannot establish clinical benefit or validate the risk score']) {
  check(textOf(feasibility).includes(label), `Study limit missing: ${label}`);
}
check(!/<(?:form|input|button|iframe)\b/i.test(readiness), 'Proposed evaluation must not accept registrations or patient data');
check(!/Toolkit V3\.5|App v1\.12|Pocket Guide v0\.3/i.test(text), 'Distinguish the rehearsal candidate from the established toolkit and software archives');
for (const doi of ['10.5281/zenodo.23050660', '10.5281/zenodo.23076500', '10.5281/zenodo.25369928', '10.5281/zenodo.22132635', '10.5281/zenodo.23051476', '10.5281/zenodo.23050675']) {
  check(visible.includes(`href="https://doi.org/${doi}"`), `Missing companion archive link: ${doi}`);
}
check(text.includes('the calculator still uses npm v1.0.0') && text.includes('Zod is required'), 'Scoring source archive must not relabel the npm runtime or omit its dependency');
check(text.includes('Toolkit V3.4.1, App v1.11.0 and Pocket Guide v0.2.2 have separate published archives'), 'Published archives must identify their separate versions');
const atlas = visible.match(/<article\b[^>]*>[\s\S]*?<\/article>/g)?.find(card => card.includes('href="https://atlas.heartlandprotocol.org"'));
check(atlas && textOf(atlas).includes('Rural Cardiology Desert Atlas'), 'Atlas card must use its published name');
check(textOf(atlas).includes('Archived release v0.3.0') && atlas.includes('href="https://doi.org/10.5281/zenodo.25369928"'), 'Atlas card must cite the current software release');
check(textOf(atlas).includes('1,372 Critical Access Hospitals') && textOf(atlas).includes('cannot verify travel times or appointment availability'), 'Keep the scope of hospital proximity explicit');
const evidenceLinks = [...section('evidence').matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
for (const [label, doi] of [
  ['Atlas software v0.3.0', '10.5281/zenodo.25369928'],
  ['county data from v0.2.0', '10.5281/zenodo.21323595'],
  ['All Atlas versions', '10.5281/zenodo.19634990'],
  ['Atlas study preprint v1', '10.20944/preprints202611.2726.v1'],
]) {
  check(evidenceLinks.some(([, href, body]) => href === `https://doi.org/${doi}` && textOf(body) === label), `Incorrect Atlas citation: ${label}`);
}
check(!/href="https:\/\/doi\.org\/10\.5281\/zenodo\.23076249"[^>]*>[^<]*(?:App|Pocket|REDCap|FHIR|Scoring|Synthetic|Atlas)/.test(visible), 'Protocol DOI must not label a companion');
check(text.includes('did not evaluate the HEARTLAND App or its AI'), 'Studies must not imply product validation');
check(visible.includes('href="https://app.heartlandprotocol.org/sandbox?utm_source=heartlandprotocol.org&amp;utm_medium=referral&amp;utm_campaign=ecosystem_navigation"'), 'Preserve the sandbox referral destination');
check(!/18566403|v3\.2|Not a medical device|No patient health information is ever stored|first titration in 14 days|same clinical endpoint as a smart-home sensor|Initiate ARNI|98\.1%|outlives|net revenue|decision.support PWA/i.test(text), 'Stale identity, promotional efficacy or activation claim remains');
check(!/href="https:\/\/(?:www\.)?(?:cureus\.com|medrxiv\.org)\/?"/.test(visible), 'Generic homepages must not stand in for a publication');
const metadata = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
check(metadata.includes('synthetic') && !metadata.includes('peer-reviewed implementation framework and open-source toolkit'), 'Metadata must distinguish scope, not endorse all software as peer-reviewed');

const exercise = stripScripts(readFileSync(pagePath('/implementation'), 'utf8'));
const pages = { '/': visible, '/implementation': exercise };
for (const [route, markup] of Object.entries(pages)) {
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  check(new Set(ids).size === ids.length, `Duplicate IDs in ${route}`);
  check(textOf(markup).includes('Release candidate v3.5.0-rc.1 · Synthetic exercises'), `Missing candidate status on ${route}`);
  check(markup.includes('href="https://doi.org/10.5281/zenodo.25370937"'), `Missing rehearsal archive on ${route}`);
  check(markup.includes('href="https://doi.org/10.5281/zenodo.23076249"'), `Missing published toolkit on ${route}`);
  const canonical = markup.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  check(canonical && new URL(canonical).href === `https://heartlandprotocol.org${route}`, `Canonical mismatch on ${route}`);
  for (const [, target, id] of markup.matchAll(/href="(\/[^"#]*)?#([^"]+)"/g)) {
    check(pages[target || route]?.includes(` id="${id}"`), `Broken link from ${route} to ${target || route}#${id}`);
  }
}
check(visible.includes('href="/implementation"'), 'Missing direct rehearsal link');
for (const id of ['capacity', 'handoff', 'workload', 'pilot', 'resources']) {
  check(visible.includes(`href="/implementation#${id}"`), `Missing home link to ${id}`);
  check(exercise.includes(`href="#${id}"`), `Missing step navigation to ${id}`);
}
const step = id => section(id, 'section', exercise);
const capacity = step('capacity');
check((capacity.match(/<select\b/g) ?? []).length === 8, 'Expected eight independently rated functions');
check((capacity.match(/<option\b[^>]*value="U"[^>]*selected/g) ?? []).length === 8, 'All coverage states must begin unverified');
for (const label of ['Risk assessment', 'Medication review and access', 'Monitoring', 'Discharge education', 'Follow-up and laboratory review', 'Staffing and cover', 'Community support', 'Financial access', 'cannot assign a tier or determine readiness']) {
  check(textOf(capacity).includes(label), `Missing shift assessment content: ${label}`);
}
check(!/<(?:form|textarea|iframe)\b|<input\b(?![^>]*\btype="radio")/i.test(exercise), 'Never collect identifiers or free text on the rehearsal page');
check((step('handoff').match(/<details\b/g) ?? []).length === 4, 'Expected four handoff decisions');
check((step('workload').match(/type="radio"/g) ?? []).length === 3, 'Expected three staffing scenarios');
for (const label of ['17.85', '18.00', '10.90', '9.00', '1.90 hours uncovered', 'base month excludes meetings and supervision']) {
  check(textOf(step('workload')).includes(label), `Missing T1 baseline or scope: ${label}`);
}
for (const label of ['separate authorization', '90 days', 'two consecutive monthly reviews', 'Pause immediately', 'Adapt and review again', 'Consider continuation', '12 months in total', 'cannot establish clinical benefit or validate the risk score']) {
  check(textOf(step('pilot')).includes(label), `Missing proposed study boundary: ${label}`);
}
const resources = step('resources');
check(resources.includes('href="https://app.heartlandprotocol.org/guide#implementation-readiness"'), 'Missing App readiness link');
for (const url of ['guide.heartlandprotocol.org/readiness#resources', 'atlas.heartlandprotocol.org/about#local-planning', 'scoring.heartlandprotocol.org/#calculator']) {
  check(resources.includes(`href="https://${url}"`), `Missing companion route: ${url}`);
}
for (const url of ['synthetic.heartlandprotocol.org/#handoff', 'redcap.heartlandprotocol.org/#coverage', 'fhir.heartlandprotocol.org/#coverage']) {
  check(step('handoff').includes(`href="https://${url}"`), `Missing handoff comparison: ${url}`);
}
check(textOf(step('handoff')).includes('SYN-01') && textOf(step('handoff')).includes('no automatic import'), 'Missing manual comparison boundary');
const files = ['overview.pdf', 'protocol.pdf', 'resource-profiles.html', 'site-worksheets.pdf', 'local-readiness-training.md', 'workload.xlsx', 'site-and-pilot.md'];
const urls = [...resources.matchAll(/href="(\/resources\/[^"]+)"/g)].map(match => match[1]);
assert.deepEqual(urls.sort(), files.map(file => `/resources/heartland-${file}`).sort(), 'Resource list must match the exercise');
for (const url of urls) {
  const bytes = readFileSync(new URL(`../public${url}`, import.meta.url));
  check(bytes.length > 0, `Empty rehearsal material: ${url}`);
  if (url.endsWith('.pdf')) check(bytes.subarray(0, 5).toString() === '%PDF-', `Invalid PDF: ${url}`);
  else if (url.endsWith('.xlsx')) check(bytes.subarray(0, 2).toString() === 'PK', `Invalid workbook: ${url}`);
  else check(bytes.toString().includes('v3.5.0-rc.1'), `Candidate version missing from ${url}`);
}
console.log(`Home and implementation verification passed: ${checks} checks on ${path} and implementation.html`);
