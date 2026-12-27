import type { ServiceGraphicNode as Node } from './site';

export type CaseStudyGraphic = { title: string; desc: string } & (
  | {
      kind: 'ops';
      team: Node;
      assistant: Node;
      customers: Node;
      website: Node;
      admin: Node;
      toolsFrame: string;
      tools: [Node, Node, Node, Node];
    }
  | {
      kind: 'standards';
      frame: string;
      existing: [Node, Node, Node];
      system: Node;
      status: Node;
    }
  | {
      kind: 'workflow';
      systems: [Node, Node, Node, Node];
      workflow: Node;
      base: Node;
      repo: Node;
    }
  | {
      kind: 'knowledge';
      engineers: Node;
      base: Node;
      hires: Node;
      capturedLabel: string;
      readLabel: string;
      modelFrame: string;
      models: [Node, Node, Node];
    }
);

export const caseStudyGraphics: Record<string, CaseStudyGraphic> = {
  'maison-de-medusa': {
    kind: 'ops',
    title: 'How the Maison de Medusa platform fits together',
    desc: 'The studio team asks the Medusa AI assistant in plain chat. The assistant works on the admin platform for bookings, slots and members. Customers use the website, which also feeds the admin platform. The platform ties together Razorpay payments, WhatsApp client messages, Zomato and Swiggy cafe orders, and Meta marketing.',
    team: { name: 'Your team', detail: 'asks in plain chat' },
    assistant: { name: 'Medusa AI', detail: 'Claude-powered assistant' },
    customers: { name: 'Customers' },
    website: { name: 'Website' },
    admin: { name: 'Admin platform', detail: 'bookings, slots, members' },
    toolsFrame: 'Tools it ties together',
    tools: [
      { name: 'Razorpay', detail: 'payments' },
      { name: 'WhatsApp', detail: 'client messages' },
      { name: 'Zomato and Swiggy', detail: 'cafe orders' },
      { name: 'Meta', detail: 'marketing' },
    ],
  },
  'hotel-booking-architecture': {
    kind: 'standards',
    title: 'Where the new booking system sits',
    desc: 'A new hotel booking system is designed to fit inside three industry standards: revenue management, property management and global distribution. The system is at the architecture stage and in active development. It is not live.',
    frame: 'Industry standards it lives inside',
    existing: [
      { name: 'RMS', detail: 'revenue management' },
      { name: 'PMS', detail: 'property management' },
      { name: 'GDS', detail: 'global distribution' },
    ],
    system: { name: 'New booking system', detail: 'designed to fit the standards' },
    status: { name: 'Architecture stage', detail: 'in active development' },
  },
  'recruitment-talent-workflow-rebuild': {
    kind: 'workflow',
    title: 'How the self-serve recruiter workflow connects',
    desc: 'An AI-driven self-serve recruiter workflow replaces manual matching. It connects the talent network, the recruiter pipeline, the hiring flow and the client base. It is built on top of the live production codebase during a large migration. The team also adopted a knowledge repo.',
    systems: [
      { name: 'Talent network' },
      { name: 'Recruiter pipeline' },
      { name: 'Hiring flow' },
      { name: 'Client base' },
    ],
    workflow: { name: 'Self-serve recruiter workflow', detail: 'AI-driven, replaces the manual matching' },
    base: { name: 'Live production codebase', detail: 'built on top of it, during a large migration' },
    repo: { name: 'Knowledge repo', detail: 'the team adopted it' },
  },
  'web-data-infrastructure-knowledge-base': {
    kind: 'knowledge',
    title: 'How the engineering knowledge base works',
    desc: 'Senior engineers are interviewed for their reasoning, and the answers are captured in a knowledge base that explains how the services work and why. New hires read it first to onboard onto complex repos. Claude, Codex and Copilot also read it, so it is model-agnostic.',
    engineers: { name: 'Senior engineers', detail: 'interviewed for their reasoning' },
    base: { name: 'Knowledge base', detail: 'how the services work and why' },
    hires: { name: 'New hires', detail: 'onboard onto complex repos' },
    capturedLabel: 'captured',
    readLabel: 'read first',
    modelFrame: 'Model-agnostic',
    models: [{ name: 'Claude' }, { name: 'Codex' }, { name: 'Copilot' }],
  },
};

export function getCaseStudyGraphic(id: string): CaseStudyGraphic {
  const graphic = caseStudyGraphics[id];
  if (!graphic) throw new Error(`Work entry "${id}" has no case study graphic in src/data/case-studies.ts`);
  return graphic;
}
