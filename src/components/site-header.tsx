'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';

const links = [
  ['Work', '/projects'], ['About', '/#about'], ['Contact', '/#contact'],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menu.current?.focus();
      }
    }}>
      <div className="frame header-inner">
        <Link className="wordmark" href="/" aria-label="GI — Godric Ikeji home" />
        <button type="button" className="menu-toggle icon-button" ref={menu}
          aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
          aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="primary-nav" className={open ? 'navigation is-open' : 'navigation'} aria-label="Primary">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={(event) => {
            if (open) {
              setOpen(false);
              const target = href.startsWith('/#') && document.getElementById(href.slice(2));
              if (target) {
                event.preventDefault();
                window.history.pushState(null, '', href);
                target.focus({ preventScroll: true });
                target.scrollIntoView({ block: 'start' });
              }
            }
          }}>{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
