export interface HowWeWorkStep {
  index: string;
  title: string;
  description: string;
}

export interface HowWeWorkGraphicNode {
  name: string;
  detail: string;
}

export interface HowWeWorkGraphic {
  title: string;
  desc: string;
  repo: HowWeWorkGraphicNode;
  planner: HowWeWorkGraphicNode;
  builder: HowWeWorkGraphicNode;
  reviewer: HowWeWorkGraphicNode;
  redTeam: HowWeWorkGraphicNode;
  approve: HowWeWorkGraphicNode;
  shipped: HowWeWorkGraphicNode;
  returnLabel: string;
  breaker: HowWeWorkGraphicNode & { label: string };
}

export const howWeWork = {
  title: 'How we work: AI-assisted engineering with human sign-off',
  heading: "We use a lot of AI. We don't let it grade its own homework.",
  answer:
    'Aurora Designs uses several AI models to plan, write and review software, and checks each one against the others. One AI plans, one writes the code, and others review it blind and attack the plan before any code exists. Everything the team learns goes into a knowledge repo that stays with the client. A person approves every push.',
  steps: [
    {
      index: '01',
      title: 'The knowledge repo comes first',
      description:
        "Every engagement starts with a knowledge repo: the systems, decisions and gotchas, written down in one place. Every engineer and every AI tool reads it before starting work and writes back what it learns. It belongs to you, and it stays when we leave. Not in Dave's head.",
    },
    {
      index: '02',
      title: 'Several models, separate jobs',
      description:
        'One AI plans. One writes the code. A second reviews the plan and the code independently. A third plays skeptic and attacks the plan before any code exists. Every objection gets an answer: accepted and fixed, or rejected with a reason.',
    },
    {
      index: '03',
      title: 'The reviewers work blind',
      description:
        'Reviewers never see our theory of the problem. They get the task and form their own view. When two AIs agree too fast, we treat that as a warning, not proof. The code and the tests that judge it are never written by the same agent.',
    },
    {
      index: '04',
      title: 'Zero assumptions',
      description:
        'We treat every claim as unverified until we read the code or run it. That includes what the AI says, what the docs say and what we assumed yesterday.',
    },
    {
      index: '05',
      title: 'Simplicity first',
      description: 'The smallest change that solves the real problem. Less code, on purpose.',
    },
    {
      index: '06',
      title: 'Circuit breaker',
      description:
        'When our conclusion changes twice, we stop guessing and bring in a human. A person reviews and approves every push to your codebase.',
    },
  ],
  graphic: {
    title: 'How a change moves from plan to shipped code',
    desc: 'A loop in one direction. Everyone reads the knowledge repo first. An AI planner makes the plan. An AI builder writes the code. A blind reviewer, who has not seen our theory of the problem, and a red team, who attacks the plan, work in parallel. You approve the push. The change ships. What we learned goes back into the knowledge repo. A separate dashed branch leaves the review stage: when the conclusion changes twice, a person decides.',
    repo: { name: 'Knowledge repo', detail: 'everyone reads it first and writes back after' },
    planner: { name: 'AI planner', detail: 'one AI plans' },
    builder: { name: 'AI builder', detail: 'one AI writes the code' },
    reviewer: { name: 'Blind reviewer', detail: 'works blind' },
    redTeam: { name: 'Red team', detail: 'attacks the plan' },
    approve: { name: 'You approve the push', detail: 'a person signs off' },
    shipped: { name: 'Shipped', detail: 'into your codebase' },
    returnLabel: 'what we learned goes back in',
    breaker: { name: 'A person decides', detail: 'stops guessing, steps in', label: 'conclusion changed twice' },
  },
  closing:
    'You get senior engineers and well-supervised robots, and a codebase your team can run after we leave.',
  cta: { label: 'Start an engagement', href: '/#contact' },
  homeLink: { label: 'How we work in full', href: '/how-we-work/' },
  breadcrumb: 'How we work',
} satisfies {
  title: string;
  heading: string;
  answer: string;
  steps: HowWeWorkStep[];
  graphic: HowWeWorkGraphic;
  closing: string;
  cta: { label: string; href: string };
  homeLink: { label: string; href: string };
  breadcrumb: string;
};
