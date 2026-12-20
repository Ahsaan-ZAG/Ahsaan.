/** Scroll to a section accounting for the sticky header. Uses Lenis when present. */
export function scrollToSection(href: string): void {
  const target = document.querySelector(href);
  if (!target) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (el: Element, opts?: object) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: -88, duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
