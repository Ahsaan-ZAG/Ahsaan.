import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '../config/site';
import { useActiveSection } from '../hooks/useActiveSection';
const ids = navLinks.map(link => link.id);

export function Brand() {
  return <a className="brand" href="#top" aria-label="Ahsaan home"><span className="brand-mark">a</span><span className="brand-copy"><strong>ahsaan<span>.</span></strong><small>digital, made meaningful.</small></span></a>;
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const active = useActiveSection(ids);
  useEffect(() => {
    if (!open) return;
    document.body.classList.add('menu-open');
    menu.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (event.key === 'Tab' && menu.current) {
        const items = Array.from(menu.current.querySelectorAll<HTMLElement>('a, button'));
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('menu-open'); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return <header className="header"><div className="header-inner container"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(link => <a key={link.id} className={active === link.id ? 'active' : ''} href={link.href}>{link.label}</a>)}</nav><a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a><button ref={toggle} className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"><Menu size={23}/></button></div>
    {open && <div className="mobile-menu" id="mobile-menu" ref={menu} role="dialog" aria-modal="true" aria-label="Navigation"><div className="mobile-menu-top"><div onClick={() => setOpen(false)}><Brand /></div><button className="menu-toggle" aria-label="Close menu" onClick={() => { setOpen(false); toggle.current?.focus(); }}><X /></button></div><nav aria-label="Mobile navigation">{navLinks.map((link, i) => <a key={link.id} href={link.href} onClick={() => setOpen(false)}><span>0{i + 1}</span>{link.label}<ArrowUpRight size={20}/></a>)}</nav><a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={18}/></a><p>Pakistan · Worldwide</p></div>}
  </header>;
}
