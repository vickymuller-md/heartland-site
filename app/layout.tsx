import { APP_RELEASE } from './software-release';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Sora, Instrument_Serif, Geist } from 'next/font/google';
import { Masthead, HeartLineMark, HEARTLAND_NETWORK } from '@heartland/ui';
import { WebAnalytics } from './web-analytics';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-editorial',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const soraMono = Sora({
  subsets: ['latin'],
  variable: '--font-mono-editorial',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://heartlandprotocol.org'),
  alternates: { canonical: '/' },
  title: {
    default: 'HEARTLAND Protocol — Heart failure care for rural America',
    template: '%s · HEARTLAND Protocol',
  },
  description:
    `Explore the HEARTLAND article, Toolkit V3.4.1 and App ${APP_RELEASE.version}. Use synthetic cases to compare staffing, referral pathways and follow-up across rural heart failure care teams.`,
  openGraph: {
    title: 'HEARTLAND Protocol',
    description:
      'Heart failure Evidence-based Access in Rural Treatment, Linking Advanced Network Delivery.',
    url: 'https://heartlandprotocol.org',
    siteName: 'HEARTLAND Protocol',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'HEARTLAND Protocol',
    description: 'Explore how rural primary care teams and regional specialists can coordinate heart failure follow-up.',
  },
  authors: [
    { name: 'Vicky Muller Ferreira, MD', url: 'https://orcid.org/0009-0009-1099-5690' },
  ],
  creator: 'Vicky Muller Ferreira, MD',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${instrumentSerif.variable} ${geist.variable} ${soraMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-terminal font-editorial text-cool antialiased [overflow-wrap:anywhere] selection:bg-alert/40 selection:text-cool [&_header>div]:flex-wrap [&_header>div]:gap-4 [&_header_a]:min-h-11 [&_header_nav_a]:inline-flex">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-panel focus:p-4">Skip to content</a>
        <Masthead
          currentSite="home"
          homeHref="/"
          navItems={[
            { label: 'Implementation', href: '/implementation' },
            { label: 'Evidence Lab', href: '/#evidence-lab' },
            { label: 'Modules', href: '/#modules' },
            { label: 'Evidence', href: '/#evidence' },
          ]}
          secondaryCta={{
            label: 'App',
            href: 'https://app.heartlandprotocol.org?utm_source=heartlandprotocol.org&utm_medium=referral&utm_campaign=ecosystem_navigation',
            external: true,
          }}
          cta={{
            label: 'Toolkit V3.4.1',
            href: 'https://doi.org/10.5281/zenodo.23076249',
            external: true,
          }}
        />
        <main id="main-content" className="flex-1 scroll-mt-44" tabIndex={-1}>{children}</main>
        <footer className="border-t border-grid bg-terminal">
          <div className="mx-auto max-w-[1200px] px-6 py-16">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-6">
                <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-lg font-semibold"><HeartLineMark className="h-7 w-7 text-alert" />Heartland</Link>
                <p><Link href="/implementation#resources" className="inline-flex min-h-11 items-center font-medium text-signal-deep underline underline-offset-4">Synthetic rehearsal materials</Link></p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-cool/80">A published implementation framework, a versioned toolkit and an open-source companion App. Article review, software testing and clinical validation are distinct.</p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-cool/80">For licensed professionals. This release does not establish FDA clearance or authorization, resolve medical-device classification, or replace clinical judgment or institutional policy. Public interactions are synthetic; authenticated workspaces remain controlled evaluation only. Real patient data and unsupervised clinical use are not authorized.</p>
              </div>
              <nav aria-label="Publication records" className="md:col-span-3">
                <h2 className="text-sm font-semibold uppercase tracking-widest">Research</h2>
                <ul className="mt-4 space-y-1 text-base text-cool/80">
                  <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://doi.org/10.7759/cureus.104817">HEARTLAND article</a></li>
                  <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://doi.org/10.5281/zenodo.23076249">Toolkit V3.4.1</a></li>
                  <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`https://doi.org/${APP_RELEASE.doi}`}>App {APP_RELEASE.version} archive</a></li>
                  <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://doi.org/10.17605/OSF.IO/YUSGH">OSF project</a></li>
                  <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://orcid.org/0009-0009-1099-5690">ORCID profile</a></li>
                </ul>
              </nav>
              <nav aria-label="HEARTLAND network" className="md:col-span-3">
                <h2 className="text-sm font-semibold uppercase tracking-widest">Network</h2>
                <ul className="mt-4 space-y-1 text-base text-cool/80">{HEARTLAND_NETWORK.map(site => <li key={site.id}><a href={site.url} aria-current={site.id === 'home' ? 'page' : undefined} className="inline-flex min-h-11 items-center underline underline-offset-4">{site.shortLabel}</a></li>)}</ul>
              </nav>
            </div>
            <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-grid pt-6 text-sm text-cool/80"><p>© {new Date().getFullYear()} Vicky Muller Ferreira, MD · Site source under MIT</p><p>Toolkit V3.4.1 · App archive {APP_RELEASE.version} · {APP_RELEASE.date}</p></div>
          </div>
        </footer>
        <WebAnalytics />
      </body>
    </html>
  );
}
