// Site copy supplied by Monique ("Monique McIntosh Portfolio - Claude.pdf"). Kept verbatim where it fits.

export const siteCopy = {
  tagline: "Two roles, one skill: getting people to use what gets built",
  hero: {
    headline: "I teach people to use new technology, and I write the story that makes it stick.",
    sub: "Digital marketer, educator and speaker. For years I’ve trained entrepreneurs, creatives and teams to adopt digital tools, and marketed products to the people who use them. Now I’m formalizing that practice in a Master’s in Technical Communication, with a focus on AI adoption.",
    status: "Seeking a Summer 2027 internship in AI adoption or product marketing",
    degreeLine:
      "M.S. in Technical Communication, NC State. In progress, expected May 2028. Based in North Carolina.",
    primaryCta: "Email Monique",
    secondaryCta: "See the work",
  },
  focus: {
    statement:
      "New technology fails when people don’t understand it, trust it or see themselves in it. My work sits in that gap, for business and consumer audiences alike.",
    areas: [
      {
        title: "AI adoption and enablement",
        tagline: "Helping teams and customers move from curiosity to confident daily use.",
        points: [
          "Hundreds of hours of live and virtual training for beginners, entrepreneurs, creatives and job seekers",
          "Curriculum built around real tasks, so learners leave with something they can use that week",
          "Plain-language explainers, review sessions and workshop materials",
          "Technical Communication training in documentation, usability and audience analysis",
        ],
      },
      {
        title: "Product marketing",
        tagline: "Turning what a product does into what an audience needs to hear.",
        points: [
          "Served as Marketing Manager at a payments company, representing the product at Expo Jamaica 2023",
          "Brand and content work for Red Stripe, L’Oréal and local businesses",
          "Positioning, messaging and launch content across social, events and PR",
          "Speaker on fintech, creator monetization and the Caribbean tech sector",
        ],
      },
    ],
  },
  work: {
    title: "Selected work",
    intro:
      "Each project below shows how I’d approach adoption: know the audience, teach by doing, and communicate clearly.",
  },
  speaking: {
    title: "Teaching and speaking",
    intro: "I’m comfortable at the front of a room, a conference stage or a Zoom grid.",
    groups: [
      {
        title: "Conferences and panels",
        items: [
          "JTDA Biztech 2023 Techfusion: Innovating Finance fintech panel",
          "Biztech Conference 2021: Unleashing the Power of Tech in the Caribbean, Innovation in Marketing",
          "Amplify Studios, The Social Square: The Future of Creator Monetization, 2023",
        ],
      },
      {
        title: "Workshops and training",
        items: [
          "PR Etc: Introduction to Digital PR",
          "LIAJA: Personal Branding for Librarians, 2023",
          "HEART: Social media agent review session",
          "Woman Up: Build That Brand, Girl webinar",
        ],
      },
      {
        title: "Community and media",
        items: [
          "She’s the Boss: Female entrepreneur stories interview",
          "UTech Future Marketers Association: guest speaker",
          "Career talk: St Hugh’s High School, 2023",
          "Kingston Creative Hub: Lunch and Learn on digital trends",
        ],
      },
    ],
  },
  organizations: {
    title: "Organizations I’ve served",
    intro: "Corporate, nonprofit, education and small-business clients across Jamaica and the Caribbean.",
    names: [
      "Red Stripe",
      "L’Oréal",
      "HEART/NSTA Trust",
      "Kingston Wharves",
      "JMEA",
      "JTDA",
      "SkyBlue Transaction Solutions",
      "Kingston Creative",
      "Catapult Arts Grant",
      "Northern Caribbean University",
      "Morris Entrepreneurship Centre",
      "Institute of Law and Economics",
      "Epic Transformation",
      "Chic Digital",
      "Regency Bar and Lounge",
      "Kamila’s Kitchen",
      "ProChoice",
      "Milani",
      "BESSA",
    ],
    testimonial:
      "Dr. Esther Zeledon, Founder and CEO of Be Act Change, shared a video testimonial after working with Monique as a digital strategy and marketing coaching client.",
  },
  contact: {
    headline: "Hosting a Summer 2027 internship in AI adoption or product marketing?",
    body: "I’d like to hear what your team is trying to launch or roll out.",
    cta: "Start a conversation",
    footer: "Monique McIntosh, North Carolina",
  },
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  audience: string;
  did: string;
  whyLabel: string;
  why: string;
  figure: string;
  figureLabel: string;
  gallery?: string[];
};

export const projects: Project[] = [
  {
    slug: "digital-entrepreneurship",
    title: "Digital entrepreneurship for unemployed youth",
    role: "Trainer, Morris Entrepreneurship Centre, Northern Caribbean University",
    audience: "Unemployed young people aged 18 to 25 and small business operators who wanted an online presence.",
    did: "Taught an 8-week, free program on starting a digital business, building a website and selling online, beginning in January 2023.",
    whyLabel: "Why it matters for AI adoption",
    why: "This is the same job as rolling out an AI tool: a mixed-experience audience, no prior assumptions, and a fixed window to build real skill.",
    figure: "8 weeks",
    figureLabel: "free program, January 2023",
  },
  {
    slug: "digital-marketing-for-creatives",
    title: "Digital marketing for creatives",
    role: "Facilitator, Catapult Arts Grant and Kingston Creative",
    audience:
      "Artists, designers and small-business owners in downtown Kingston, including community sessions in Greenwich Town.",
    did: "Facilitated social media training that compared digital channels by audience, content length and purpose, using local creators as live examples. Participants, including a graphic designer and a hair stylist, shared video takeaways afterward.",
    whyLabel: "Why it matters for AI adoption",
    why: "I teach with examples from the learner’s own field, and I collect participant feedback. Both habits drive adoption.",
    figure: "Live examples",
    figureLabel: "from the learner’s own field",
    gallery: ["/images/workshop-classroom.jpg"],
  },
  {
    slug: "marketing-a-payments-product",
    title: "Marketing a payments product",
    role: "Marketing Manager, eZeePayments",
    audience: "Business owners and exhibition visitors at Expo Jamaica 2023, in the fintech space.",
    did: "Led the company’s presence and video content at the expo, and spoke on the Innovating Finance panel at the JTDA Biztech 2023 Techfusion conference.",
    whyLabel: "Why it matters for product marketing",
    why: "I’ve explained a technical product to non-technical buyers in person, on camera and on stage.",
    figure: "Expo 2023",
    figureLabel: "Expo Jamaica and JTDA Biztech",
  },
  {
    slug: "brand-content-at-scale",
    title: "Brand content at scale",
    role: "Social media management and production, Red Stripe (part of Heineken)",
    audience: "Consumers of one of Jamaica’s best-known beverage brands.",
    did: "Managed social media content and worked as a production assistant on Beer Love Season 2. I also spoke at Red Stripe’s Amplified Mentorship event.",
    whyLabel: "Why it matters for product marketing",
    why: "Consistent voice, campaign thinking and audience work for a consumer brand with a strong identity.",
    figure: "Red Stripe",
    figureLabel: "Beer Love Season 2",
  },
];

export function speakingItems(items: string[]) {
  return items.map((name) => ({ name }));
}
