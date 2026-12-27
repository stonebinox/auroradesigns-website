import type { ServiceGraphicNode as Node } from './site';

export interface HeroData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  cta: { label: string; href: string };
  graphic: HeroGraphic;
}

export interface HeroGraphic {
  title: string;
  desc: string;
  team: Node;
  askLabel: string;
  buildFrame: string;
  build: [Node, Node, Node];
  actLabel: string;
  toolsFrame: string;
  tools: [Node, Node, Node, Node];
  outcome: Node;
}

export const hero: HeroData = {
  eyebrow: 'Software architecture & engineering consultancy',
  headline: 'Forward-deployed engineers for AI-native systems.',
  subheadline:
    "We join your engineering team and own the messy, high-stakes work: AI agents and MCP integrations, backend architecture, and the systems around them. Several AI models check each other's work, and a person approves every push.",
  cta: { label: 'Start an engagement', href: '/#contact' },
  graphic: {
    title: 'What an engagement delivers',
    desc: 'Your team asks in plain language. The AI agents, MCP connectors and workflows we build act on your existing tools, such as payments, messaging, booking and your codebase. We stay until the system runs on its own as a business workflow, with your people still approving changes.',
    team: { name: 'Your team', detail: 'asks in plain language' },
    askLabel: 'plain chat',
    buildFrame: 'What we build',
    build: [{ name: 'AI agents' }, { name: 'MCP connectors' }, { name: 'Workflows' }],
    actLabel: 'acts on',
    toolsFrame: 'Your existing tools',
    tools: [{ name: 'Payments' }, { name: 'Messaging' }, { name: 'Booking' }, { name: 'Your codebase' }],
    outcome: { name: 'Runs on its own', detail: 'we stay until it does' },
  },
};
