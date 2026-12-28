'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { person, sections } from '@/content/site';

const links = [
  { href: '/', title: 'About' },
  { href: '/#experience', title: 'Experience' },
  ...sections.filter((s) => s.show).map((s) => ({ href: `/${s.slug}/`, title: s.title })),
  { href: '/contact/', title: 'Contact' },
];

export default function Menu() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const current = (href: string) => (path.replace(/\/?$/, '/') === href ? 'page' : undefined);

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/" onClick={close}>{person.name}</Link>
        <button className="toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Main" data-open={open}>
          {links.map((l) => (
            <Link
              key={l.href}
              className={l.href === '/contact/' ? 'contact' : undefined}
              href={l.href}
              aria-current={current(l.href)}
              onClick={close}
            >
              {l.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
