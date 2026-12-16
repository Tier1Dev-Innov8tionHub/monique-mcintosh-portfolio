export const siteCopy = {
  tagline: "AI Adoption & Product Marketing",
  hero: {
    intro: "I’m Monique McIntosh, a digital marketer and educator looking for a",
    internship: "Summer 2027 internship",
    focus: "in AI adoption or product marketing.",
  },
  focus: {
    statement: "At NC State, I’m studying documentation, usability and audience analysis as part of my M.S. in Technical Communication. I’m especially interested in how people learn to use AI tools in their day-to-day work.",
  },
  work: {
    title: "Selected work",
    intro:
      "From a course on AI for hospitality owners to a payments product for merchants, my work starts with what people need to do.",
  },
  speaking: {
    title: "Teaching and speaking",
    intro: "I teach digital marketing in classrooms and online, and speak about fintech, creator income and the Caribbean tech sector.",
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
  },
  contact: {
    headline: "Hiring for Summer 2027?",
    body: "I’m looking for an internship in AI adoption or product marketing. I’d love to hear about your team and the people you’re building for.",
    footer: "Monique McIntosh, North Carolina",
  },
};

export type Project = {
  slug: string;
  category: string;
  summary: string;
  title: string;
  role: string;
  audience: string;
  did: string;
  whyLabel: string;
  why: string;
  figure: string;
  figureLabel: string;
  gallery?: string[];
  related?: { label: string; text: string };
};

export const projects: Project[] = [
  {
    slug: "digital-training",
    category: "AI adoption & enablement",
    title: "Teaching digital and AI skills in hospitality",
    role: "Course co-developer",
    summary: "I co-developed a Digital and AI Transformation course for 30 Caribbean hospitality owners. The course earned a 95% satisfaction rating.",
    audience: "Thirty hospitality business owners in the Caribbean.",
    did: "I worked with Epic Transformation and the Caribbean Tourism Organization to develop a Digital and AI Transformation course for hospitality businesses.",
    whyLabel: "Course feedback",
    why: "The course received a 95% satisfaction rating.",
    figure: "95%",
    figureLabel: "course satisfaction",
    related: {
      label: "Beyond hospitality",
      text: "Since March 2020, I’ve designed and taught courses in digital marketing, entrepreneurship and online sales for HEART Trust NSTA, Northern Caribbean University, Kingston Creative and others. I’ve trained more than 2,500 creatives across the Caribbean. A separate social media course for Guardian Group sales representatives earned a 98% satisfaction rating.",
    },
  },
  {
    slug: "marketing-a-payments-product",
    category: "Product marketing",
    title: "Introducing merchants to eZeePayments",
    role: "Marketing Manager, eZeePayments",
    summary: "I explained digital payments to business owners in person and on camera at Expo Jamaica. Our booth generated hundreds of qualified B2B leads.",
    audience: "Business owners and other visitors to Expo Jamaica 2023.",
    did: "I led the company’s presence and video content at Expo Jamaica, where we had a booth for the first time. I also spoke on the Innovating Finance panel at JTDA Biztech 2023.",
    whyLabel: "Product communication",
    why: "I explained a technical product to non-technical buyers in person, on camera and on stage.",
    figure: "150%+",
    figureLabel: "year-over-year growth in organic leads",
  },
  {
    slug: "digital-entrepreneurship",
    category: "Course design & training",
    summary: "I taught a free eight-week program on starting a digital business, building a website and selling online.",
    title: "Digital entrepreneurship for unemployed youth",
    role: "Trainer, Morris Entrepreneurship Centre, Northern Caribbean University",
    audience: "Unemployed young people aged 18 to 25 and small business operators who wanted an online presence.",
    did: "Taught an 8-week, free program on starting a digital business, building a website and selling online, beginning in January 2023.",
    whyLabel: "Why it matters for AI adoption",
    why: "For a group with different levels of experience, I’d give everyone a concrete task to practice with an AI tool, just as this course centered on building a website.",
    figure: "8 weeks",
    figureLabel: "free program, January 2023",
  },
  {
    slug: "digital-marketing-for-creatives",
    category: "Digital marketing training",
    summary: "I used local creators’ work to show artists and business owners how to choose a social channel for their audience.",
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
    slug: "brand-content-at-scale",
    category: "Brand marketing",
    title: "Social content for Red Stripe",
    summary: "I managed social media content and worked on Beer Love Season 2. Red Stripe Corporate reached 329% of its LinkedIn engagement target.",
    role: "Social media management and production, Red Stripe (part of Heineken)",
    audience: "Consumers of one of Jamaica’s best-known beverage brands.",
    did: "Managed social media content and worked as a production assistant on Beer Love Season 2. I also spoke at Red Stripe’s Amplified Mentorship event.",
    whyLabel: "Why it matters for product marketing",
    why: "Consistent voice, campaign thinking and audience work for a consumer brand with a strong identity.",
    figure: "329%",
    figureLabel: "of the LinkedIn engagement target",
  },
];

export function speakingItems(items: string[]) {
  return items.map((name) => ({ name }));
}
