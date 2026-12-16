export const person = {
  name: "Monique McIntosh",
  location: "North Carolina",
  title: "Professional Digital Marketer, Freelance Marketing Consultant, Educator & Speaker",
  greeting: "Hi, I'm Monique!",
  degree: "M.S. Technical Communication, NC State",
  degreeStatus: "In progress, expected May 2028",
  email: "hello@iammoniquemcintosh.com",
  phone: "876 291 8819",
  phoneHref: "tel:+18762918819",
  linkedin: "https://www.linkedin.com/in/monique-mcintosh/",
  instagram: "https://www.instagram.com/iam.moniquemcintosh/",
  tiktok: "https://www.tiktok.com/@moonthego_",
  discovery: "https://tidycal.com/moniquemcintosh/15-minute-meeting",
  shadow: "https://iammoniquemcintosh.com/shadow-consultancy",
  hub: "https://www.innov8tionhub.com/",
  hubAbout: "https://www.innov8tionhub.com/about",
  hubEssay: "https://www.innov8tionhub.com/blog/why-i-started-innov8tion-hub",
  jbdc: "https://www.jbdc.net/digital-jamaica-presenterswho-are-they/",
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/speaking", label: "Speaking" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const secondaryNav = [
  { href: "/experience", label: "Experience" },
  { href: "/direction", label: "Direction" },
];

export const intro =
  "I'm a Digital Marketing Specialist, Educator and Speaker who has worked with both local and international brands across multiple industries to leverage the power of digital to achieve their goals. I've also spent hundreds of hours training creatives and entrepreneurs to use digital platforms to grow their brands and/or businesses. Graduate study now points that practice toward AI adoption and product marketing.";

export const services = [
  { name: "Brand Strategy" },
  { name: "Digital Marketing Training" },
  { name: "Digital Content Production" },
  { name: "Book Me As A Speaker", href: "mailto:hello@iammoniquemcintosh.com?subject=Speaking%20enquiry" },
  { name: "Book A Consultation Session", href: "https://tidycal.com/moniquemcintosh/15-minute-meeting" },
  {
    name: "Marketing Shadow Consultancy",
    href: "https://iammoniquemcintosh.com/shadow-consultancy",
  },
];

export const clients = [
  "Red Stripe",
  "HEART NSTA Trust",
  "Regency Bar & Lounge",
  "Kingston Creative",
  "Jamaica Manufacturers and Exporters Association",
  "Sky Blue Transaction Solutions",
  "businesschic",
  "Catapult Arts Grant",
  "Jamaica Technology and Digital Alliance",
  "L'Oréal",
  "Bessa",
  "Kamila's Kitchen",
  "Prochoice Home Centre & Hardware",
  "Milani",
  "Epic Transformation",
  "Northern Caribbean University",
  "Kingston Wharves Limited",
  "Morris Entrepreneurship Centre",
  "Institute of Law & Economics",
];

export const metrics = [
  {
    figure: "2,500+",
    label: "Creatives trained across the Caribbean in digital marketing and entrepreneurship programmes.",
  },
  {
    figure: "329%",
    label: "Of the LinkedIn engagement target for Red Stripe Corporate, with Instagram follower growth at 475% of the July 2021 goal.",
  },
  {
    figure: "150%",
    label: "Year-over-year increase in lead generation for Sky Blue Transactions, from organic marketing.",
  },
  {
    figure: "95%",
    label: "Satisfaction on a Digital and AI Transformation course for 30 Caribbean hospitality owners.",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  period?: string;
  figure: string;
  figureLabel: string;
  gallery?: string[];
  kicker: string;
  title: string;
  summary: string;
  result: string;
  href?: string;
  hrefLabel?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "red-stripe",
    client: "Red Stripe Corporate",
    period: "July 2021",
    figure: "329%",
    figureLabel: "of the LinkedIn engagement KPI",
    kicker: "Demand",
    title: "Red Stripe Corporate",
    summary:
      "Managed the brand’s digital marketing and beat the engagement targets the team was measured on.",
    result:
      "LinkedIn engagement reached 329% of the KPI. New Instagram followers in July 2021 reached 475% of the goal.",
  },
  {
    slug: "jtda-rebrand",
    client: "Jamaica Technology and Digital Alliance",
    figure: "200%",
    figureLabel: "engagement growth in six months",
    kicker: "Brand",
    title: "Jamaica Technology and Digital Alliance",
    summary:
      "Led the rebrand and the digital presence that carried it. The brand system from that period is still in use.",
    result: "Engagement rose 200% within six months.",
  },
  {
    slug: "sky-blue-transactions",
    client: "Sky Blue Transactions",
    period: "January 2023 — November 2024",
    figure: "150%+",
    figureLabel: "year-over-year organic lead growth",
    kicker: "Product marketing",
    title: "Sky Blue Transactions",
    summary:
      "Marketing manager for this fintech, covering campaigns, merchant growth, and the company’s first Expo Jamaica booth.",
    result:
      "Organic lead generation grew more than 150% year over year. Active merchants grew more than 50%. The Expo booth produced hundreds of qualified leads.",
  },
  {
    slug: "kamila-brands",
    client: "Kamila's Kitchen and Kamila McDonald",
    figure: "150%+",
    figureLabel: "above attendance target",
    gallery: ["/images/kamila-kitchen.jpg", "/images/kamila-sushi.jpg", "/images/event-welcome.jpg", "/images/event-night.jpg"],
    kicker: "Partnerships",
    title: "Kamila McDonald and her brands",
    summary:
      "Negotiated collaborations, including Malta Jamaica and Red Stripe, and ran branded events such as Move On The Mountain and the Thank Jah Is Friday Live series.",
    result:
      "Sponsorships reached six- and seven-figure JMD deals. Attendance ran more than 150% above target, and the events generated millions in revenue.",
  },
  {
    slug: "esther-zeledon",
    client: "Dr. Esther Zeledon",
    figure: "70%",
    figureLabel: "lead generation lift from consultation",
    kicker: "Advisory",
    title: "Dr. Esther Zeledon",
    summary: "Digital marketing strategy and consultation for a client outside consumer brands.",
    result: "Lead generation rose 70% from the consultation sessions.",
  },
  {
    slug: "digital-training",
    client: "HEART Trust NSTA, NCU, Kingston Creative and others",
    period: "March 2020 — Present",
    figure: "2,500+",
    figureLabel: "creatives trained",
    gallery: ["/images/workshop-classroom.jpg", "/images/school-assembly.jpg"],
    kicker: "Training",
    title: "Programmes people could use on Monday",
    summary:
      "Designed and taught digital marketing, digital entrepreneurship, and online sales for HEART Trust NSTA, Northern Caribbean University, Kingston Creative, and others. One student recorded a 1,000% increase in sales within three months of finishing the course.",
    result:
      "With Epic Transformation and the Caribbean Tourism Organization, co-developed a Digital and AI Transformation course for 30 Caribbean hospitality owners. Satisfaction was 95%. A social media marketing programme for Guardian Group sales representatives reached 98% satisfaction.",
  },
  {
    slug: "jmea-sponsorship",
    client: "Jamaica Manufacturers and Exporters Association",
    period: "2019",
    figure: "365%",
    figureLabel: "rise in cash sponsorship",
    kicker: "Sponsorship",
    title: "Jamaica Manufacturers and Exporters Association",
    summary: "Designed and sold the sponsorship plan for the association.",
    result: "Cash sponsorship rose 365%. In-kind contributions rose 943%.",
  },
  {
    slug: "innov8tion-hub",
    client: "Innov8tion Hub",
    period: "March 2025 — Present",
    figure: "Brand · Lead · Knowledge",
    figureLabel: "one system, not three handoffs",
    kicker: "Systems",
    title: "Innov8tion Hub",
    summary:
      "Founder of a Kingston studio that groups the work as Brand, Lead, and Knowledge: positioning and websites, follow-up that matches how Caribbean businesses sell, and training so the team can run it. Published client stories include CapSol Advisory, Ashir Consulting, Sea Island Skin Care, and Kingston Creative’s CREATE & EARN workshop in Montego Bay.",
    result:
      "The public site describes the standard: copy written for referral, Instagram, and WhatsApp behavior, and AI used when it saves time.",
    href: person.hub,
    hrefLabel: "innov8tionhub.com",
  },
];

export type Role = {
  dates: string;
  title: string;
  org: string;
  points: string[];
};

export const roles: Role[] = [
  {
    dates: "March 2025 — Present",
    title: "Founder and CEO",
    org: "Innov8tion Hub",
    points: [
      "Strategy, websites, marketing, training, and AI support for Caribbean and diaspora businesses.",
      "Social media marketing training for Guardian Group sales representatives, with 98% satisfaction.",
      "Digital marketing and AI transformation training for hospitality owners, with the Caribbean Tourism Organization and Epic Transformation, at 95% satisfaction.",
    ],
  },
  {
    dates: "January 2024 — Present",
    title: "Chief Strategy Officer",
    org: "CapSol Advisory Limited",
    points: [
      "Caribbean expansion work, including grant funding from the Caribbean Development Bank. The project is in implementation.",
      "Feasibility study for an international tourism operator considering Jamaica, covering competitive position across more than 15 regional operators, infrastructure, and financial projections.",
      "Business plans that extend the firm past executive and financial coaching into a broader advisory offer.",
    ],
  },
  {
    dates: "March 2025 — November 2025",
    title: "Director of Operations",
    org: "Epic Transformation Limited",
    points: [
      "Operations for a digital transformation team: staffing, onboarding, training documentation, and delivery.",
      "Employee satisfaction improved 25%. On-time project delivery rose 20 percentage points, to 70% year over year.",
      "Used Asana for a live view of the work, and tightened cost control without dropping the quality bar.",
    ],
  },
  {
    dates: "January 2023 — November 2024",
    title: "Marketing Manager",
    org: "Sky Blue Transactions Limited",
    points: [
      "Organic campaigns for this ecommerce fintech. Lead generation grew more than 150% year over year.",
      "Active merchants grew more than 50% year over year.",
      "First Expo Jamaica booth, with hundreds of qualified B2B leads.",
    ],
  },
  {
    dates: "March 2020 — Present",
    title: "Digital marketer, trainer, and course developer",
    org: "Independent",
    points: [
      "Courses for HEART Trust NSTA, Northern Caribbean University, Kingston Creative, and related programmes. More than 2,500 creatives trained.",
      "Red Stripe Corporate digital marketing. Jamaica Technology and Digital Alliance rebrand. Client strategy, including Dr. Esther Zeledon.",
      "Producer and host of Tech Time on Sun City 104.9 FM (2021–2022), also streamed on the Sun City app, and co-host of Digital Jamaica programming from 2020 to 2022.",
    ],
  },
  {
    dates: "2019 — 2021",
    title: "Trainer, sponsor, and agency partner",
    org: "Selected earlier roles",
    points: [
      "Sponsorship Coordinator, Jamaica Manufacturers and Exporters Association (2019): 365% increase in cash sponsorship and 943% in in-kind contributions.",
      "Digital marketing and content marketing trainer, iCreate Institute (2019–2020), including the Digital Marketing Institute’s Certified Digital Marketing Professional syllabus.",
      "Co-founder, Digital Disruption Agency, and partner at Digital Jamaica, focused on digital literacy for Jamaican and Caribbean audiences.",
    ],
  },
];

export const education = [
  {
    years: "In progress, expected May 2028",
    credential: "M.S. in Technical Communication",
    school: "North Carolina State University",
  },
  {
    years: "2023",
    credential: "Fundamentals of Sales Management",
    school: "TGL Group",
  },
  {
    years: "2019",
    credential: "Certified Digital Marketing Professional",
    school: "Digital Marketing Institute",
  },
  {
    years: "2015",
    credential: "B.A. in Integrated Marketing Communications, First Class Honours",
    school: "The University of the West Indies",
  },
];

export const quote = {
  text: "Engaging, she didn't present generic information she brought insights specific to my client. Anytime I'm back in Jamaica and doing a training of this kind, she is my go-to.",
  name: "Jarrod Best-Mitchell",
  role: "Business consultant, on a social selling workshop in Jamaica",
};

export type ListItem = { name: string; type?: string; href?: string };
export type ListSection = { title: string; items: ListItem[] };

export const speakingExtras: ListItem[] = [
  { type: "Mentorship", name: "Amplified Mentorship, powered by Red Stripe Corporate, 2023" },
  { type: "Talk", name: "Royal Optimist Club of Kingston — Let’s Talk: Digital Income Hacking, 26 October 2021" },
  { type: "Lunch & learn", name: "Innovation Hub Lunch & Learn — Power Your Creative Business, 13 January 2021" },
  { type: "Talk", name: "Rotaract — From Day to Vision: Finding Your Place in a Digital Space" },
  { type: "Recording", name: "Speaking feature on YouTube", href: "https://www.youtube.com/watch?v=FnoeTKZHyYU&t=34s" },
  { type: "Recording", name: "Speaking feature on Google Drive", href: "https://drive.google.com/file/d/1ldARr2AjLV-ku6QGXOR_aXSEC3kDrcxE/view?usp=sharing" },
  { type: "Recording", name: "Interview recording on YouTube", href: "https://www.youtube.com/watch?v=Jf0q0BDIe_s&t=329s" },
  { type: "Recording", name: "Second interview recording on YouTube", href: "https://www.youtube.com/watch?v=7UxCgLB_b3Y" },
];

export const archiveSections: ListSection[] = [
  {
    title: "Digital training",
    items: [
      {
        name: "Digital Creative Training — Digital Marketing for Creatives. Host: Jacqui Passley. Facilitator: Monique McIntosh. With Catapult Arts Grant, Kingston Creative, and Fresh Milk.",
        href: "https://youtu.be/aLBHCddsmkg",
      },
      { name: "Introduction to Digital PR" },
      { name: "Digital Entrepreneurship" },
      { name: "Social Media Marketing for Creatives" },
    ],
  },
  {
    title: "Community outreach",
    items: [
      { name: "Recap from Kingston Creative social media training in Greenwich Town, Downtown Kingston" },
      { name: "Testimonial from a graphic designer: social media training powered by Kingston Creative" },
      { name: "Testimonial from a hair stylist: social media training powered by Kingston Creative" },
      { name: "8-week Digital Entrepreneurship training for unemployed youth and entrepreneurs" },
      {
        name: "Google Drive file from this page",
        href: "https://drive.google.com/file/d/1PXnLXJz3SxHgBg2qNLL2kIJhRZ2oXnBJ/view?usp=sharing",
      },
      {
        name: "Second Google Drive file from this page",
        href: "https://drive.google.com/file/d/1t10YhCExvizCbEu8RGxc6qCVfJW9QvBA/view?usp=sharing",
      },
    ],
  },
  {
    title: "Client features",
    items: [
      { name: "Epic Transformation Ltd: Women in Leadership Brunch n Learn event recap" },
      { name: "Epic Transformation Ltd: International Women’s Month recap" },
      { name: "Red Stripe Corporate: social media management, content samples" },
      { name: "Kamila’s Kitchen: Move on the Mountain, 25 June 2022, Skyline Drive, and sushi bar content" },
      { name: "Red Stripe Corporate: Beer Love Season 2, production assistant" },
      { name: "eZeePayments: Expo Jamaica 2023" },
    ],
  },
];
