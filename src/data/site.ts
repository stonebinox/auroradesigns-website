export interface Faq {
  q: string;
  a: string;
}

export interface ServiceGraphicNode {
  name: string;
  detail?: string;
}

type Trio = [ServiceGraphicNode, ServiceGraphicNode, ServiceGraphicNode];

export type ServiceGraphic = { title: string; desc: string } & (
  | {
      kind: 'embedded';
      frame: string;
      team: Trio;
      engineer: ServiceGraphicNode;
      repo: ServiceGraphicNode;
    }
  | {
      kind: 'gateway';
      team: ServiceGraphicNode;
      assistant: ServiceGraphicNode;
      server: ServiceGraphicNode;
      gate: ServiceGraphicNode;
      systemsFrame: string;
      systems: Trio;
      audit: ServiceGraphicNode;
    }
  | {
      kind: 'standards';
      frame: string;
      existing: Trio;
      system: ServiceGraphicNode;
    }
  | {
      kind: 'beforeAfter';
      beforeLabel: string;
      afterLabel: string;
      customer: ServiceGraphicNode;
      before: { middle: ServiceGraphicNode; system: ServiceGraphicNode };
      after: { middle: ServiceGraphicNode; system: ServiceGraphicNode };
    }
  | {
      kind: 'hub';
      repo: ServiceGraphicNode;
      engineers: ServiceGraphicNode;
      aiTools: ServiceGraphicNode;
      readLabel: string;
      writeLabel: string;
    }
);

export interface Service {
  id: string;
  name: string;
  description: string;
  answer: string;
  audience: string;
  deliverables: string[];
  proof: string[];
  proofNote: string;
  related: string[];
  graphic: ServiceGraphic;
  faqs: Faq[];
}

export interface IndustryDemo {
  src: string;
  poster: string;
  caption: string;
  transcript: string;
  captionsSrc?: string;
}

export type IndustryModuleKind =
  | 'assistant'
  | 'booking'
  | 'enquiry'
  | 'website'
  | 'calendar'
  | 'reminder'
  | 'rebook'
  | 'joined'
  | 'deposit';

export interface IndustryGraphicNode {
  name: string;
  detail: string;
}

export interface IndustryHeroGraphic {
  title: string;
  desc: string;
  tools: [IndustryGraphicNode, IndustryGraphicNode, IndustryGraphicNode];
  assistant: IndustryGraphicNode;
  question: string;
  answer: string;
}

export interface IndustryExample {
  question: string;
  answer: string;
}

export interface IndustryPage {
  slug: string;
  label: string;
  metaTitle: string;
  heading: string;
  answer: string;
  problems: string[];
  modules: { name: string; text: string; kind: IndustryModuleKind }[];
  heroGraphic: IndustryHeroGraphic;
  example: IndustryExample;
  proof: { caseStudyId: string; text: string; linkLabel: string };
  demo?: IndustryDemo;
  startSteps: string[];
  faqs: Faq[];
  serviceIds: string[];
  cta: string;
}

export interface SiteData {
  brand: string;
  legalName: string;
  url: string;
  email: string;
  phone: {
    display: string;
    href: string;
  };
  whatsapp: { label: string; cta: string; href: string };
  location: string;
  citationLocation: string;
  countries: string[];
  social: { label: string; href: string }[];
  entity: string;
  category: string;
  founders: {
    name: string;
    jobTitle: string;
    summary?: string;
    sameAs: string[];
    personId?: string;
    url?: string;
    email?: string;
  }[];
  sameAs: string[];
  knowsAbout: string[];
  services: Service[];
  industries: IndustryPage[];
  faqs: Faq[];
  keyPages: { label: string; path: string; description: string }[];
}

const entity =
  'Aurora Designs is a software architecture and engineering consultancy based in Bangalore, India. It embeds forward-deployed engineers with client teams to build AI-native systems: AI agents, MCP integrations and the backend architecture around them.';

const countries = [
  'USA',
  'Australia',
  'Canada',
  'Estonia',
  'Poland',
  'UK',
  'Jordan',
  'India',
];

const citationLocation = 'Bangalore, India (remote, worldwide)';

const email = 'contact@auroradesignshq.com';

const phone = {
  display: '+91 63600 58954',
  href: 'tel:+916360058954',
};

const countryList = `${countries.slice(0, -1).join(', ')} and ${countries[countries.length - 1]}`;

const services: Service[] = [
    {
      id: 'forward-deployed-engineering',
      name: 'Forward-deployed engineering',
      description:
        'Engineers who join the client team and work in its repos, tools and delivery rhythm.',
      answer:
        'Aurora Designs provides forward-deployed engineers: senior engineers who join your team and work in your repos, tools and delivery rhythm. They plan, build and ship with your people, not through a vendor thread, and leave a knowledge repo your team keeps.',
      audience:
        'Teams with a hard technical problem, a deadline and no spare senior capacity.',
      deliverables: [
        'Engineers in your standups, your repos and your review process',
        'A knowledge repo of the system, its decisions and its gotchas',
        'Production code, reviewed by several AI models and approved by a person',
      ],
      proof: [
        'web-data-infrastructure-knowledge-base',
        'recruitment-talent-workflow-rebuild',
      ],
      proofNote: 'The web-data infrastructure and recruitment case studies.',
      related: ['engineering-knowledge-bases', 'systems-architecture'],
      graphic: {
        kind: 'embedded',
        title: 'How a forward-deployed engineer works inside your team',
        desc: 'A dashed frame labelled Your team holds three things: Standups, Your repos and Code review. Our engineer sits inside the frame and works through all three. Outside the frame is the knowledge repo, which stays with you when we leave.',
        frame: 'Your team',
        team: [{ name: 'Standups' }, { name: 'Your repos' }, { name: 'Code review' }],
        engineer: { name: 'Our engineer' },
        repo: { name: 'Knowledge repo', detail: 'stays when we leave' },
      },
      faqs: [
        {
          q: 'How is this different from outsourcing?',
          a: 'We work inside your team and your codebase, not on a separate track. Your engineers see every change, and the knowledge stays with them.',
        },
        {
          q: 'Do you work in our time zone?',
          a: 'We are based in Bangalore and work remotely with clients in the USA, Australia, Canada, Europe, the Middle East and India.',
        },
      ],
    },
    {
      id: 'ai-agents-mcp',
      name: 'AI agents and MCP integrations',
      description:
        'AI agents and Model Context Protocol servers that connect AI to business systems.',
      answer:
        'Aurora Designs builds AI agents and Model Context Protocol (MCP) servers that connect AI to the systems a business already runs on. Your team can then run operations in plain chat: look up a client, take an action, or read a trend, with the same permissions as your existing tools.',
      audience:
        'Businesses whose people spend their day moving between dashboards, spreadsheets and chat apps.',
      deliverables: [
        'An MCP server that exposes your business actions to an AI assistant, with previews and confirmation before writes',
        'Integrations with the tools you already use, such as payments, messaging and booking',
        'An audit trail of what the AI did and for whom',
      ],
      proof: ['maison-de-medusa'],
      proofNote:
        'Maison de Medusa. One admin, working with an AI assistant, manages 90+ members, four instructors and a six-person cafe team.',
      related: ['ai-workflow-rebuilds', 'forward-deployed-engineering'],
      graphic: {
        kind: 'gateway',
        title: 'How an AI assistant reaches your systems through an MCP server',
        desc: 'Your team asks in plain chat. An AI assistant passes the request to an MCP server. Writes go through a gate that shows a preview and waits for you to confirm. The MCP server then reaches your systems, such as payments, messaging and booking. The MCP server also feeds an audit log that records what the AI did and for whom.',
        team: { name: 'Your team', detail: 'asks in plain chat' },
        assistant: { name: 'AI assistant', detail: 'connects via MCP' },
        server: { name: 'MCP server', detail: 'your business actions' },
        gate: { name: 'Preview, then you confirm', detail: 'before writes' },
        systemsFrame: 'Your systems',
        systems: [{ name: 'Payments' }, { name: 'Messaging' }, { name: 'Booking' }],
        audit: { name: 'Audit log', detail: 'what the AI did, for whom' },
      },
      faqs: [
        {
          q: 'What is MCP?',
          a: 'The Model Context Protocol is an open standard for connecting AI assistants to tools and data. One server can work with several AI clients.',
        },
        {
          q: 'Can the AI make mistakes in our systems?',
          a: 'Writes go through previews and explicit confirmation, and backend permissions stay the final check.',
        },
      ],
    },
    {
      id: 'systems-architecture',
      name: 'Backend and systems architecture',
      description:
        'Architecture for systems that must fit existing industry standards and live production code.',
      answer:
        'Aurora Designs designs backend and system architecture for software that has to fit existing industry standards and live production code. We design inside the frameworks your industry already runs on, rather than around them.',
      audience:
        'Teams building on top of legacy systems, industry standards or a live user base.',
      deliverables: [
        'An architecture that integrates with the standards and systems you cannot replace',
        'Written decisions with the reasons and the options rejected',
        'A design reviewed by several AI models and challenged before any code exists',
      ],
      proof: ['hotel-booking-architecture'],
      proofNote:
        'The hotel-booking architecture case study (architecture stage, in active development).',
      related: ['forward-deployed-engineering', 'ai-agents-mcp'],
      graphic: {
        kind: 'standards',
        title: 'How a new system fits inside what you cannot replace',
        desc: 'A dashed frame labelled Standards you cannot replace holds three existing things: industry standards, legacy systems and live production code. The new system sits inside the frame and connects to each of them. Its decisions are written down and reviewed before code.',
        frame: 'Standards you cannot replace',
        existing: [{ name: 'Industry standards' }, { name: 'Legacy systems' }, { name: 'Live production code' }],
        system: { name: 'New system', detail: 'written decisions, reviewed before code' },
      },
      faqs: [
        {
          q: 'Do you only design, or also build?',
          a: 'Both. Architecture work can continue into implementation with the same engineers.',
        },
        {
          q: 'Can you work with our legacy systems?',
          a: 'Yes. Most of our work builds on existing production code, not greenfield.',
        },
      ],
    },
    {
      id: 'ai-workflow-rebuilds',
      name: 'AI workflow rebuilds',
      description:
        'Turning human-run processes into self-serve, AI-driven workflows.',
      answer:
        'Aurora Designs rebuilds human-run business processes as self-serve, AI-driven workflows. We work on top of your live production code and users, so the service keeps running while it changes.',
      audience:
        'Companies where a manual, people-heavy process limits growth.',
      deliverables: [
        'A self-serve workflow that replaces the manual steps',
        'Integration across the systems the process touches',
        'A knowledge repo your team can use to extend it',
      ],
      proof: ['recruitment-talent-workflow-rebuild'],
      proofNote:
        'The recruitment case study: a human-mediated talent service rebuilt into a self-serve, AI-driven recruiter workflow during a large migration.',
      related: ['ai-agents-mcp', 'forward-deployed-engineering'],
      graphic: {
        kind: 'beforeAfter',
        title: 'A human-run process before and after the rebuild',
        desc: 'Two rows. Before: a customer reaches your system through a person in the middle. After: the customer uses a self-serve workflow that replaces the manual steps and reaches your system directly, with your live production code kept running.',
        beforeLabel: 'Before',
        afterLabel: 'After',
        customer: { name: 'Customer' },
        before: {
          middle: { name: 'A person in the middle', detail: 'manual steps' },
          system: { name: 'Your system', detail: 'live production code' },
        },
        after: {
          middle: { name: 'Self-serve workflow', detail: 'replaces the manual steps' },
          system: { name: 'Your system', detail: 'live production code' },
        },
      },
      faqs: [
        {
          q: 'Do we need to rebuild from scratch?',
          a: 'No. We build on your existing codebase and live users.',
        },
        {
          q: 'Which AI models do you use?',
          a: 'The one that fits the job. Our past work has used Claude, Gemini and others.',
        },
      ],
    },
    {
      id: 'engineering-knowledge-bases',
      name: 'Engineering knowledge bases',
      description:
        'A knowledge repo that engineers and AI tools read first, and that stays with the client after the engagement.',
      answer:
        'Aurora Designs builds engineering knowledge bases: one repo that holds how your systems work and why, read first by every engineer and every AI tool. It works with Claude, Codex or Copilot, and it stays with your team.',
      audience:
        "Teams where critical knowledge lives in a few senior engineers' heads, and new hires take months to onboard.",
      deliverables: [
        'Interviews with your engineers to capture the reasoning behind your systems',
        'A model-agnostic knowledge repo your AI tools read before they work',
        'A habit: engineers and AI tools write back what they learn',
      ],
      proof: ['web-data-infrastructure-knowledge-base'],
      proofNote:
        'The web-data infrastructure case study. The team adopted the knowledge base and contributes to it.',
      related: ['forward-deployed-engineering', 'ai-workflow-rebuilds'],
      graphic: {
        kind: 'hub',
        title: 'How engineers and AI tools use the knowledge repo',
        desc: 'The knowledge repo sits in the centre. Engineers on one side and AI tools on the other each read it first and write back what they learn.',
        repo: { name: 'Knowledge repo', detail: 'how your systems work and why' },
        engineers: { name: 'Engineers' },
        aiTools: { name: 'AI tools' },
        readLabel: 'read first',
        writeLabel: 'write back',
      },
      faqs: [
        {
          q: 'Is this just documentation?',
          a: 'No. It is written for AI tools as much as people, and it changes how they work in your repos.',
        },
        {
          q: 'Which AI tools does it work with?',
          a: 'Claude, Codex and Copilot. It is plain files in a repo, so it is not tied to one vendor.',
        },
      ],
    },
];

const industries: IndustryPage[] = [
  {
    slug: 'studios',
    label: 'Studios',
    metaTitle: 'Booking platforms and AI ops assistants for boutique studios',
    heading: 'Booking and AI operations for boutique studios',
    answer: `Aurora Designs builds booking platforms and AI operations assistants for Pilates, yoga, boxing and fitness studios. We can build your booking and membership system from scratch, or add an assistant on top of the tool you already use, so the owner can ask "who is about to lapse?" and get an answer in seconds. We are based in Bangalore, India, and work with studios in India and abroad.`,
    problems: [
      `Bookings arrive by Instagram DM, WhatsApp and phone, and someone copies them into a calendar.`,
      `Class packs and renewals live in a spreadsheet, or in one person's head.`,
      `You opened a second location, and now nobody sees both studios in one place.`,
      `You pay for a booking app, but getting a simple answer still means exporting a report.`,
      `Trial clients come in, and nobody follows up.`,
      `Instructor cover is sorted in a group chat at 6am.`,
    ],
    modules: [
      {
        name: 'An ops assistant on your current booking tool.',
        kind: 'assistant',
        text: `Ask in plain words: "What does today look like?", "Who has not booked for two weeks?", "Which morning classes are half empty?" It reads your data and answers. Any change needs your confirmation. We connect where your booking tool's API allows.`,
      },
      {
        name: 'A booking and membership platform.',
        kind: 'booking',
        text: `Classes, private sessions, trials, packs, memberships, payments, waitlists and WhatsApp reminders, built around how your studio works.`,
      },
      {
        name: 'An enquiry and trial follow-up flow.',
        kind: 'enquiry',
        text: `Every trial request gets a reply, a booked class and a follow-up, from Instagram, WhatsApp or your website.`,
      },
      {
        name: 'A website that brings in members.',
        kind: 'website',
        text: `Fast, easy to edit, with booking built in and pages that Google and AI assistants can read.`,
      },
    ],
    heroGraphic: {
      title: 'How the assistant connects to your tools',
      desc: `A diagram. A group labelled Your tools holds three tools you already use, a booking tool with the class schedule, WhatsApp with member messages and a spreadsheet with memberships and renewals, feed one ops assistant that sits on top of them. The assistant answers the owner. Example, fictional data: asked who renews this week, it answers that 4 renewals are due and 2 members have not visited in 10 days.`,
      tools: [
        { name: 'Booking tool', detail: 'class schedule' },
        { name: 'WhatsApp', detail: 'member messages' },
        { name: 'Spreadsheet', detail: 'memberships, renewals' },
      ],
      assistant: { name: 'Ops assistant', detail: 'on top of your tools' },
      question: 'Who renews this week?',
      answer: '4 renewals due. 2 have not visited in 10 days.',
    },
    example: {
      question: 'Which trial clients have not booked a class yet?',
      answer: '5 trials in the last 14 days. 3 have had no follow-up message.',
    },
    proof: {
      caseStudyId: 'maison-de-medusa',
      text: `Maison de Medusa, a luxury Reformer Pilates studio and European tea room in Bangalore, runs on a platform we built: the website, bookings, memberships, instructor schedules and an AI assistant the team uses in plain chat. One admin, working with the assistant, manages 90+ members, four instructors and a six-person cafe team.`,
      linkLabel: 'Read the Maison de Medusa case study',
    },
    startSteps: [
      `A short call about how your studio runs today.`,
      `We pick the one thing that costs you the most time.`,
      `We build that first, usually in a few weeks, and your team uses it before we build the next part.`,
    ],
    faqs: [
      {
        q: 'Do we have to replace our booking software?',
        a: `No. Most studios start with an assistant on top of the tool they already use. We replace a system only when it holds you back.`,
      },
      {
        q: 'Which booking tools can you connect to?',
        a: `We connect where the tool offers an API or a data export. We check access for your tool before we commit to anything.`,
      },
      {
        q: 'Can the assistant change bookings or memberships?',
        a: `Only if you want it to. By default it reads. Any change shows a preview first and needs your confirmation.`,
      },
      {
        q: 'Is this only for large studios?',
        a: `No. It helps most when one or two people run everything, or when you open a second location.`,
      },
      {
        q: 'Where is our member data stored?',
        a: `In your own systems. We do not copy your member data into ours. Where the law needs a data processing agreement, we sign one.`,
      },
    ],
    serviceIds: ['ai-agents-mcp', 'ai-workflow-rebuilds'],
    cta: 'Tell us how your studio runs today.',
  },
  {
    slug: 'venues-and-hotels',
    label: 'Venues and hotels',
    metaTitle: 'Wedding and event enquiry agents for venues and hotels',
    heading: 'Enquiry handling and AI operations for venues and boutique hotels',
    answer: `Aurora Designs builds enquiry agents and AI operations assistants for wedding venues, event spaces and boutique hotel groups. Enquiries from your website, WhatsApp, Instagram and email land in one place, get a fast reply, a booked site visit and follow-ups, and the owner can ask which dates are held and which leads are going cold. We work on top of your current booking engine and CRM. We are based in Bangalore, India.`,
    problems: [
      `Wedding enquiries come in by phone, WhatsApp, Instagram, a website form and marketplace listings.`,
      `Each property has its own inbox, and nobody sees the whole pipeline.`,
      `A couple asks about a date, and someone has to check three places to answer.`,
      `Quotes go out, and follow-ups depend on who remembers.`,
      `You cannot tell which marketing channel brings the weddings that actually book.`,
      `The booking engine handles rooms well, but groups, retreats and events still run on email.`,
    ],
    modules: [
      {
        name: 'An enquiry agent.',
        kind: 'enquiry',
        text: `It replies at once, asks the right questions (date, guest count, budget, property), books the site visit or call, routes the lead to the right person and chases follow-ups. A person approves anything that matters.`,
      },
      {
        name: 'A date and space calendar.',
        kind: 'calendar',
        text: `Holds, confirmed events and open dates across halls, lawns and rooms, in one view.`,
      },
      {
        name: 'An ops assistant for owners.',
        kind: 'assistant',
        text: `Ask "which enquiries are waiting for a quote?", "what is still open in February for 500 guests?" or "where did last quarter's weddings come from?" It reads your CRM, booking engine and calendar. We connect where each tool's API allows.`,
      },
      {
        name: 'Retreat and event booking.',
        kind: 'deposit',
        text: `Deposits and confirmations for the things your room booking engine does not cover.`,
      },
    ],
    heroGraphic: {
      title: 'How the assistant connects to your tools',
      desc: `A diagram. A group labelled Your tools holds three tools you already use, an enquiry inbox for web forms and email, a calendar with date holds and a quote sheet with pricing and proposals, feed one venue assistant that sits on top of them. The assistant answers the owner. Example, fictional data: asked which February dates are on hold, it answers that there are 3 holds for 500 or more guests and 1 quote unanswered for 6 days.`,
      tools: [
        { name: 'Enquiry inbox', detail: 'web forms, email' },
        { name: 'Calendar', detail: 'date holds' },
        { name: 'Quote sheet', detail: 'pricing, proposals' },
      ],
      assistant: { name: 'Venue assistant', detail: 'on top of your tools' },
      question: 'Which February dates are on hold?',
      answer: '3 holds for 500+ guests. 1 quote unanswered for 6 days.',
    },
    example: {
      question: 'Which channel brought the weddings that booked?',
      answer: 'Of 9 weddings booked last quarter, 5 came from referrals and 4 from the website form.',
    },
    proof: {
      caseStudyId: 'maison-de-medusa',
      text: `We built the same kind of system for a boutique wellness studio in Bangalore: bookings, operations and an AI assistant the team runs in plain chat. The venue version applies the same approach to enquiries, dates and events.`,
      linkLabel: 'Read the case study',
    },
    startSteps: [
      `A short call about where your enquiries come from and how they are handled today.`,
      `We connect one channel and one property first.`,
      `We measure reply time and site visits booked, then add the next channel.`,
    ],
    faqs: [
      {
        q: 'We already use a CRM. Do we need to replace it?',
        a: `No. The agent and the assistant work on top of the CRM and booking engine you have, where their APIs allow.`,
      },
      {
        q: 'Will the agent reply to couples without us?',
        a: `It sends fast first replies and booking links. Quotes, prices and anything sensitive go to a person to approve.`,
      },
      {
        q: 'Can it handle several properties?',
        a: `Yes. Each enquiry is routed to the right property and person, and owners see all properties in one view.`,
      },
      {
        q: 'Does it work with WhatsApp?',
        a: `Yes, through the official WhatsApp Business platform.`,
      },
      {
        q: 'Where is guest data stored?',
        a: `In your own systems. Where the law needs a data processing agreement, we sign one.`,
      },
    ],
    serviceIds: ['ai-agents-mcp', 'ai-workflow-rebuilds', 'systems-architecture'],
    cta: 'Tell us how enquiries reach you today.',
  },
  {
    slug: 'clinics',
    label: 'Clinics',
    metaTitle: 'Booking and AI ops assistants for physio clinics',
    heading: 'Booking and AI operations for physio and allied-health clinics',
    answer: `Aurora Designs builds booking flows and AI operations assistants for physiotherapy and allied-health clinics, including clinics that also run Pilates classes. The owner can ask "which patients have no next appointment?" or "where are the gaps this week?" across every location, and the front desk gets reminders drafted for them. We work on top of your practice software and handle only booking and scheduling data unless you ask for more. We are based in Bangalore, India.`,
    problems: [
      `Appointments, classes and memberships live in two or three different systems.`,
      `Each location has its own account, and nobody sees the whole practice.`,
      `Patients drop off part-way through a treatment plan, and nobody notices.`,
      `No-shows cost you slots every week.`,
      `The front desk spends the day on the phone.`,
      `Prices and timetables differ between your website and your booking pages.`,
    ],
    modules: [
      {
        name: 'An ops assistant across your locations.',
        kind: 'assistant',
        text: `Ask in plain words about utilisation, gaps, no-shows and patients without a next appointment. It reads booking and scheduling data from your practice software, where its API allows.`,
      },
      {
        name: 'Follow-up and reminder flows.',
        kind: 'reminder',
        text: `Drafted reminders for patients who have drifted, sent by your front desk on WhatsApp, SMS or email.`,
      },
      {
        name: 'Joined-up booking for appointments and classes.',
        kind: 'joined',
        text: `One place for patients to book physio, massage and clinical Pilates.`,
      },
      {
        name: 'A clinic website',
        kind: 'website',
        text: `with correct locations, timetables and prices, and booking built in.`,
      },
    ],
    heroGraphic: {
      title: 'How the assistant connects to your tools',
      desc: `A diagram. A group labelled Your tools holds three tools you already use, a practice system with appointments, treatment plans with sessions booked against planned, and reminders by SMS and WhatsApp, feed one clinic assistant that sits on top of them. The assistant answers the owner. Example, fictional data: asked who is mid-plan with no next visit, it answers 7 patients, 3 of them at the north clinic.`,
      tools: [
        { name: 'Practice system', detail: 'appointments' },
        { name: 'Treatment plans', detail: 'sessions booked vs planned' },
        { name: 'Reminders', detail: 'SMS, WhatsApp' },
      ],
      assistant: { name: 'Clinic assistant', detail: 'on top of your tools' },
      question: 'Who is mid-plan with no next visit?',
      answer: '7 patients. 3 at the north clinic.',
    },
    example: {
      question: 'How many no-shows did we have this week?',
      answer: '11 across three locations. Tuesday mornings had the most, with 4.',
    },
    proof: {
      caseStudyId: 'maison-de-medusa',
      text: `We built a booking platform and an AI operations assistant for a boutique wellness studio in Bangalore. The clinic version applies the same approach to appointments, treatment plans and classes.`,
      linkLabel: 'Read the case study',
    },
    startSteps: [
      `A short call about your locations, your software and your biggest leak (no-shows, drop-offs or admin time).`,
      `We connect one location first, with booking data only.`,
      `You see the answers in your first weeks, then we add the rest.`,
    ],
    faqs: [
      {
        q: 'Do you access clinical notes?',
        a: `No. We work with booking and scheduling data. Clinical records stay in your practice software.`,
      },
      {
        q: 'Do we have to change our practice software?',
        a: `No. We work on top of it, where its API allows.`,
      },
      {
        q: 'How do you handle patient privacy?',
        a: `Data stays in your systems and in the region the law requires. We sign a data processing agreement and agree where any data is hosted before we start.`,
      },
      {
        q: 'Can it send messages to patients by itself?',
        a: `By default it drafts and your team sends. Automatic reminders are switched on only if you choose.`,
      },
      {
        q: 'We run Pilates classes too. Does that work?',
        a: `Yes. Classes and appointments can sit in one view and, if you want, one booking flow.`,
      },
    ],
    serviceIds: ['ai-agents-mcp', 'ai-workflow-rebuilds'],
    cta: 'Tell us how your clinic runs today.',
  },
  {
    slug: 'salons',
    label: 'Salons',
    metaTitle: 'Booking and AI ops assistants for salons and beauty brands',
    heading: 'Booking and AI operations for salons and beauty brands',
    answer: `Aurora Designs builds booking flows and AI operations assistants for salons, beauty and aesthetics brands. Clients book consultations and appointments online instead of by phone, and the owner can ask which clients are due back, which stylists are fully booked and how each location is doing, across every salon. We work on top of your current salon software and shop. We are based in Bangalore, India.`,
    problems: [
      `"Call the salon to book" is still the main booking route.`,
      `Each salon has its own phone number, and nobody sees the whole diary.`,
      `Consultations happen in person, and the notes stay on paper.`,
      `Regular clients drift away, and nobody notices until they are gone.`,
      `Your products sell online, but the salon and the shop do not know about each other.`,
      `You are opening new locations faster than the systems can keep up.`,
    ],
    modules: [
      {
        name: 'Online booking with consultation intake.',
        kind: 'booking',
        text: `Clients book the service and answer the consultation questions before they arrive, with reminders on WhatsApp.`,
      },
      {
        name: 'Client return and rebooking flows.',
        kind: 'rebook',
        text: `The owner sees who is due back, and the team gets drafted messages to send.`,
      },
      {
        name: 'An ops assistant across your salons.',
        kind: 'assistant',
        text: `Ask about bookings, stylist utilisation, repeat visits and product sales by location. It reads your salon software and shop, where their APIs allow.`,
      },
      {
        name: 'Salon and shop joined up.',
        kind: 'joined',
        text: `Service history and product reorders in one view.`,
      },
    ],
    heroGraphic: {
      title: 'How the assistant connects to your tools',
      desc: `A diagram. A group labelled Your tools holds three tools you already use, a booking tool with chairs and stylists, WhatsApp with client messages and a till with retail and payments, feed one salon assistant that sits on top of them. The assistant answers the owner. Example, fictional data: asked which stylists have gaps tomorrow, it answers 2 stylists and 5 open slots after 2pm.`,
      tools: [
        { name: 'Booking tool', detail: 'chairs, stylists' },
        { name: 'WhatsApp', detail: 'client messages' },
        { name: 'Till', detail: 'retail, payments' },
      ],
      assistant: { name: 'Salon assistant', detail: 'on top of your tools' },
      question: 'Which stylists have gaps tomorrow?',
      answer: '2 stylists, 5 open slots after 2pm.',
    },
    example: {
      question: 'Which regular clients are due back?',
      answer: '14 clients have not rebooked in 8 weeks. 6 of them usually visit monthly.',
    },
    proof: {
      caseStudyId: 'maison-de-medusa',
      text: `We built a booking platform and an AI operations assistant for a boutique wellness studio in Bangalore. The salon version applies the same approach to appointments, consultations and repeat visits.`,
      linkLabel: 'Read the case study',
    },
    startSteps: [
      `A short call about how bookings and consultations work today.`,
      `We start with one salon or one service line.`,
      `We roll out to the other locations once the team is happy with it.`,
    ],
    faqs: [
      {
        q: 'We already use a salon booking app. Do we need to switch?',
        a: `No. We work on top of it where its API allows, and fill the gaps around it.`,
      },
      {
        q: 'Can clients book consultations online?',
        a: `Yes, with intake questions before the visit, so the stylist is prepared.`,
      },
      {
        q: 'Does it work across franchise or partner salons?',
        a: `Yes. Each salon keeps its own view, and the brand sees all of them.`,
      },
      {
        q: 'Can it connect to our online shop?',
        a: `Where the shop's API allows, yes. That links service history to product reorders.`,
      },
      {
        q: 'Where is client data stored?',
        a: `In your own systems. Where the law needs a data processing agreement, we sign one.`,
      },
    ],
    serviceIds: ['ai-agents-mcp', 'ai-workflow-rebuilds'],
    cta: 'Tell us how your salons take bookings today.',
  },
];

export const site: SiteData = {
  brand: 'Aurora Designs',
  legalName: 'Aurora Designs LLP',
  url: 'https://www.auroradesignshq.com',
  email,
  phone,
  whatsapp: {
    label: 'WhatsApp',
    cta: 'Message us on WhatsApp',
    href: `https://wa.me/${phone.href.replace(/\D/g, '')}`,
  },
  location: citationLocation,
  citationLocation,
  countries,
  social: [],
  entity,
  category: 'Software architecture and engineering consultancy',
  founders: [
    {
      name: 'Anoop Santhanam',
      jobTitle: 'Co-founder, Aurora Designs LLP',
      summary: 'Leads engineering.',
      personId: 'https://anoopsanthanam.com/#person',
      url: 'https://anoopsanthanam.com/',
      email: 'anoop@auroradesignshq.com',
      sameAs: ['https://anoopsanthanam.com/', 'https://linkedin.com/in/anoop-1507'],
    },
    { name: 'Anusha Rao', jobTitle: 'Co-founder, Aurora Designs LLP', sameAs: [] },
  ],
  sameAs: [
    'https://www.instagram.com/auroradesignsai/',
    'https://linkedin.com/company/aurora-designs-llp/',
  ],
  knowsAbout: [
    'AI agents',
    'Model Context Protocol (MCP)',
    'AI-native software',
    'Software architecture',
    'Backend engineering',
    'Forward-deployed engineering',
    'Multi-model AI orchestration',
    'Engineering knowledge bases',
  ],
  services,
  industries,
  faqs: [
    { q: 'What does Aurora Designs do?', a: entity },
    {
      q: 'What is a forward-deployed engineer?',
      a: "An engineer who works inside the client's team, in its repos and delivery rhythm, rather than through a vendor thread.",
    },
    {
      q: 'How does Aurora Designs use AI?',
      a: 'One AI plans, one writes the code, and others review it blind and attack the plan. A person approves every push.',
    },
    {
      q: 'Where does Aurora Designs work?',
      a: `Aurora Designs is based in Bangalore, India, and works remotely. It has clients in the ${countryList}.`,
    },
    {
      q: 'What stays after an engagement ends?',
      a: 'The knowledge repo, the documented decisions, and a team that can run the system.',
    },
    {
      q: 'Who founded Aurora Designs?',
      a: 'Anoop Santhanam and Anusha Rao, co-founders of Aurora Designs LLP.',
    },
    {
      q: 'Does AI write code that goes straight to production?',
      a: "No. Several models check each other's work, and a person reviews and approves every push.",
    },
    {
      q: 'Which AI models do you use?',
      a: 'The one that fits the job. Past work has used Claude, Codex, Gemini and Copilot.',
    },
    {
      q: 'How do I start an engagement?',
      a: `Email ${email}.`,
    },
  ],
  keyPages: [
    {
      label: 'Home',
      path: '/',
      description: 'Overview of Aurora Designs, its services and how to get in touch.',
    },
    {
      label: 'How we work',
      path: '/how-we-work/',
      description: 'The working method: knowledge repo, AI planning and review, human approval.',
    },
    ...services.map((s) => ({
      label: s.name,
      path: `/services/${s.id}/`,
      description: s.description,
    })),
    ...industries.map((i) => ({
      label: `For ${i.label.toLowerCase()}`,
      path: `/for/${i.slug}/`,
      description: i.metaTitle,
    })),
    {
      label: 'Selected work',
      path: '/#work',
      description: 'Case studies of systems built and shipped to production.',
    },
    {
      label: 'Products',
      path: '/#products',
      description: 'Products Aurora Designs builds and runs.',
    },
    {
      label: 'FAQ',
      path: '/faq/',
      description: 'Answers to questions buyers ask before they hire Aurora Designs.',
    },
    {
      label: 'About',
      path: '/about/',
      description: 'Who founded Aurora Designs and what the team does.',
    },
    {
      label: 'Contact',
      path: '/#contact',
      description: 'How to start an engagement.',
    },
  ],
};
