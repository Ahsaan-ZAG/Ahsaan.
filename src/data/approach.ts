export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const approachSteps: ApproachStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We get close to your goals, your users and the problem that matters most.',
    detail: 'Clarity before commitment.',
  },
  {
    number: '02',
    title: 'Define',
    description: 'We turn what we learn into a clear plan, product direction and technical foundation.',
    detail: 'A plan you can believe in.',
  },
  {
    number: '03',
    title: 'Design & Build',
    description: 'Product thinking, thoughtful design and engineering move forward together.',
    detail: 'Craft meets execution.',
  },
  {
    number: '04',
    title: 'Launch & Evolve',
    description: 'We release with care, learn from real use and keep improving what matters.',
    detail: 'Built to get better.',
  },
];
