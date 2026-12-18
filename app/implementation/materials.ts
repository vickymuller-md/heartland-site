export const CANDIDATE_VERSION = 'v3.5.0-rc.1';

export const MATERIALS = {
  overview: {
    title: 'One-page overview', format: 'PDF', href: '/resources/heartland-overview.pdf',
    use: 'Brief the team before assigning roles.',
  },
  protocol: {
    title: 'Candidate protocol', format: 'PDF', href: '/resources/heartland-protocol.pdf',
    use: 'Read the resource profiles and proposed evaluation in context.',
  },
  profiles: {
    title: 'Resource profiles', format: 'HTML', href: '/resources/heartland-resource-profiles.html',
    use: 'Compare a phone-based clinic, a mixed workflow and a regional partner.',
  },
  sheets: {
    title: 'Fillable site worksheets', format: 'PDF', href: '/resources/heartland-site-worksheets.pdf',
    use: 'Keep one copy per reviewer. Use pages 1–5 to document the exercise.',
  },
  training: {
    title: 'Local training pack', format: 'Markdown', href: '/resources/heartland-local-readiness-training.md',
    use: 'Choose from 12 scenarios and record what the observer saw.',
  },
  workbook: {
    title: 'Workload workbook', format: 'XLSX', href: '/resources/heartland-workload.xlsx',
    use: 'Adjust task counts, protected hours, backup coverage and funding.',
  },
  pilot: {
    title: 'Site and pilot guide', format: 'Markdown', href: '/resources/heartland-site-and-pilot.md',
    use: 'Plan the joint rehearsal and document a proposed day 90 decision.',
  },
} as const;
