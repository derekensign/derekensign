/** Shared, real content for every design variant so they compare apples to apples. */

export interface Project {
  slug: string;
  name: string;
  url: string;
  domain: string;
  summary: string;
  stack: string[];
  image: string;
  featured?: boolean;
}

export interface Service {
  title: string;
  need: string;
  description: string;
  stack: string;
}

export const projects: Project[] = [
  {
    slug: 'txlege-tracker',
    name: 'TxLege Tracker',
    url: 'https://txlegetracker.com',
    domain: 'txlegetracker.com',
    summary:
      'Follow any Texas bill from filing to law: where it stands, what it would change, and when you can still tell lawmakers what you think. Every fact links back to the Legislature’s own records.',
    stack: ['Next.js', 'AWS CDK', 'DynamoDB', 'Vercel'],
    image: '/work/txlege-tracker.jpg',
    featured: true,
  },
  {
    slug: 'verde-manager',
    name: 'Verde Manager',
    url: 'https://verdemanager.com',
    domain: 'verdemanager.com',
    summary:
      'Roster, salary cap and allocation money for Austin FC, with an assistant that knows the MLS rulebook.',
    stack: ['Next.js', 'TypeScript', 'Claude'],
    image: '/verde-manager-screenshot.jpg',
  },
  {
    slug: 'verde-run-in',
    name: 'Verde Run-In',
    url: 'https://austin-fc-playoff-tracker.vercel.app',
    domain: 'austin-fc-playoff-tracker.vercel.app',
    summary: 'Austin FC playoff odds, refreshed every hour from American Soccer Analysis data.',
    stack: ['AWS Lambda', 'Vercel'],
    image: '/work/verde-run-in.jpg',
  },
  {
    slug: 'golden-bota',
    name: 'Golden Bota',
    url: 'https://golden-bota.vercel.app',
    domain: 'golden-bota.vercel.app',
    summary:
      'MLS fantasy where only goals count. Private leagues, a snake draft, a live transfer window and a table that moves with every real goal.',
    stack: ['Next.js', 'AWS Lambda', 'DynamoDB', 'Cognito'],
    image: '/work/golden-bota.jpg',
  },
  {
    slug: 'texas-race-tracker',
    name: 'Texas Race Tracker',
    url: 'https://texas-race-tracker.vercel.app',
    domain: 'texas-race-tracker.vercel.app',
    summary: 'Polls, prediction markets and county maps for the 2026 Texas races on one page.',
    stack: ['Static site', 'Lambda'],
    image: '/work/texas-race-tracker.jpg',
  },
  {
    slug: 'studydeck',
    name: 'StudyDeck',
    url: 'https://studydeck-brown.vercel.app',
    domain: 'studydeck-brown.vercel.app',
    summary: 'Flashcards and study sets with sharing, practice modes and paid plans.',
    stack: ['Next.js', 'Neon', 'Vercel'],
    image: '/work/studydeck.jpg',
  },
];

export const services: Service[] = [
  {
    title: 'Web apps',
    need: 'A tool your team uses every day',
    description:
      'Dashboards, portals and internal tools built from scratch around how your business actually works.',
    stack: 'Next.js, TypeScript, Postgres',
  },
  {
    title: 'Data tools',
    need: 'Numbers people can act on',
    description:
      'Pipelines and visualizations that turn spreadsheets and APIs into something people check daily.',
    stack: 'AWS Lambda, DynamoDB, D3',
  },
  {
    title: 'Websites',
    need: 'A site that loads fast and is easy to change',
    description: 'Responsive marketing and product sites that hold up on a phone and are simple to update.',
    stack: 'Next.js, Tailwind, Vercel',
  },
  {
    title: 'AI features',
    need: 'Assistants and search wired to your data',
    description:
      'Chat, search and content tools added to your product and grounded in your own documents and rules.',
    stack: 'Claude, embeddings, RAG',
  },
];

export const links = {
  email: 'd@derekensign.com',
  github: 'https://github.com/derekensign',
  linkedin: 'https://linkedin.com/in/derekensign',
};
