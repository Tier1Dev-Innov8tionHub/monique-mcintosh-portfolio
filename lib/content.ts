export const person = {
  name: "Monique McIntosh",
  location: "Kingston, Jamaica",
  title: "Professional Digital Marketer, Freelance Marketing Consultant, Educator & Speaker",
  greeting: "Hi, I'm Monique!",
  degree: "M.S. Technical Communication, NC State",
  degreeStatus: "In progress",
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
  { href: "/experience", label: "Experience" },
  { href: "/direction", label: "Direction" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  { name: "Brand Strategy" },
  { name: "Digital Marketing Training" },
  { name: "Digital Content Production" },
  { name: "Book Me As A Speaker" },
  { name: "Book A Consultation Session" },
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
  kicker: string;
  title: string;
  summary: string;
  result: string;
  href?: string;
  hrefLabel?: string;
};

export const cases: CaseStudy[] = [
  {
    kicker: "Demand",
    title: "Red Stripe Corporate",
    summary:
      "Managed the brand’s digital marketing and beat the engagement targets the team was measured on.",
    result:
      "LinkedIn engagement reached 329% of the KPI. New Instagram followers in July 2021 reached 475% of the goal.",
  },
  {
    kicker: "Brand",
    title: "Jamaica Technology and Digital Alliance",
    summary:
      "Led the rebrand and the digital presence that carried it. The brand system from that period is still in use.",
    result: "Engagement rose 200% within six months.",
  },
  {
    kicker: "Product marketing",
    title: "Sky Blue Transactions",
    summary:
      "Marketing manager for this fintech, covering campaigns, merchant growth, and the company’s first Expo Jamaica booth.",
    result:
      "Organic lead generation grew more than 150% year over year. Active merchants grew more than 50%. The Expo booth produced hundreds of qualified leads.",
  },
  {
    kicker: "Partnerships",
    title: "Kamila McDonald and her brands",
    summary:
      "Negotiated collaborations, including Malta Jamaica and Red Stripe, and ran branded events such as Move On The Mountain and the Thank Jah Is Friday Live series.",
    result:
      "Sponsorships reached six- and seven-figure JMD deals. Attendance ran more than 150% above target, and the events generated millions in revenue.",
  },
  {
    kicker: "Advisory",
    title: "Dr. Esther Zeledon",
    summary: "Digital marketing strategy and consultation for a client outside consumer brands.",
    result: "Lead generation rose 70% from the consultation sessions.",
  },
  {
    kicker: "Training",
    title: "Programmes people could use on Monday",
    summary:
      "Designed and taught digital marketing, digital entrepreneurship, and online sales for HEART Trust NSTA, Northern Caribbean University, Kingston Creative, and others. One student recorded a 1,000% increase in sales within three months of finishing the course.",
    result:
      "With Epic Transformation and the Caribbean Tourism Organization, co-developed a Digital and AI Transformation course for 30 Caribbean hospitality owners. Satisfaction was 95%. A social media marketing programme for Guardian Group sales representatives reached 98% satisfaction.",
  },
  {
    kicker: "Sponsorship",
    title: "Jamaica Manufacturers and Exporters Association",
    summary: "Designed and sold the sponsorship plan for the association.",
    result: "Cash sponsorship rose 365%. In-kind contributions rose 943%.",
  },
  {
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
    years: "In progress",
    credential: "M.S. in Technical Communication",
    school: "North Carolina State University",
  },
  {
    years: "2015",
    credential: "B.A. in Integrated Marketing Communications, First Class Honours",
    school: "The University of the West Indies",
  },
  {
    years: "2019",
    credential: "Certified Digital Marketing Professional",
    school: "Digital Marketing Institute",
  },
  {
    years: "2023",
    credential: "Fundamentals of Sales Management",
    school: "TGL Group",
  },
];

export const quote = {
  text: "Engaging, she didn't present generic information she brought insights specific to my client. Anytime I'm back in Jamaica and doing a training of this kind, she is my go-to.",
  name: "Jarrod Best-Mitchell",
  role: "Business consultant, on a social selling workshop in Jamaica",
};
