import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import Menu from '@/components/Menu';
import { person } from '@/content/site';
import './globals.css';

const font = localFont({
  src: './fonts/schibsted-grotesk.woff2',
  weight: '400 900',
  fallback: ['Arial', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://garnaik.com'),
  title: { default: person.name, template: `%s | ${person.name}` },
  description: `${person.name}. ${person.headline}`,
  openGraph: { type: 'website', siteName: person.name },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={font.className}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Menu />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
          <p className="links">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a rel="me" href={person.linkedin}>LinkedIn</a>
            <a rel="me" href={person.github}>GitHub</a>
          </p>
          <p>This is a personal, non-commercial site. The views here are my own and don’t represent any employer or client.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
