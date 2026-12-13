/**
 * -----------------------------------------------------------------------------
 * SITE CONFIG — edit everything about "you" here in one place.
 * Names, links, nav, and all home-page copy read from this file.
 * -----------------------------------------------------------------------------
 */

export const site = {
  name: 'Anand Deshpande',
  firstName: 'Anand',
  title: 'Product manager',
  location: 'Bengaluru, India',
  url: 'https://ananddeshpande.in',
  description:
    'Anand Deshpande is a product manager at Microsoft, working on security for OAuth apps, cloud identities and AI agents. He came to product from engineering, and builds small products on the side.',

  // The hero. Wrap a phrase in {{ }} to set it in italics.
  heroHeadline: 'I like problems that don’t have {{a playbook yet.}}',
  heroSub:
    'I’m a product manager at Microsoft, working on security for the apps, cloud identities and AI agents that now sign in to companies alongside people. I came to product from engineering, and I still build things on weekends, mostly to understand them better.',

  // Short facts shown under the hero.
  facts: [
    { label: 'Now', value: 'Product manager, Microsoft' },
    { label: 'Working on', value: 'Security for OAuth apps, cloud identities and AI agents' },
    { label: 'Before', value: 'Three years as a software engineer, building consumer products' },
    { label: 'Studied', value: 'MBA, XLRI' },
  ],

  // Contact + social. Leave a value empty ('') to hide that link.
  email: 'anandd512@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/anandd512',
    github: 'https://github.com/anandd512',
  },

  contact: {
    eyebrow: 'Contact',
    heading: 'Say hello',
    body: 'Happy to talk about identity security, early-stage products, or something you’re building on the side. Email works best.',
    copied: 'Copied',
  },
  footerNote: 'Built by me, with help from AI.',
} as const;

export type NavItem = { label: string; href: string; id?: string };

// `id` ties a link to a home-page section for the active-section highlight.
export const nav: NavItem[] = [
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Side projects', href: '/#projects', id: 'projects' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];

/**
 * AT WORK — the day job, in plain words.
 */
export const dayJob = {
  eyebrow: 'At work',
  heading: 'The newest users at work {{aren’t people.}}',
  paragraphs: [
    'Every time someone clicks “Allow” to let an app into their work account (that’s OAuth), the app gets access of its own, often long after the person has forgotten about it. Add cloud identities, the accounts software uses to sign in to other software, and now AI agents that act on someone’s behalf, and you get the fastest-growing population in most companies. None of them have a desk, a manager or a last day.',
    'At Microsoft, I build security products for this population. It’s zero-to-one work: the technology changes month to month, customers are still working out what they need, and some basic questions don’t have industry answers yet. So most of the job is the basics, done often: talking to customers, letting data settle debates, and shipping early enough to learn.',
  ],
};

/**
 * SIDE PROJECTS section header.
 */
export const projectsSection = {
  eyebrow: 'Side projects',
  heading: 'I understand an idea better {{once I’ve built it.}}',
  sub: 'AI-assisted development makes it possible to try one over a weekend, so I do. Each project is written up the way I’d write up a product at work: what I noticed, the bet, how I’d know it worked, and what happened.',
};
