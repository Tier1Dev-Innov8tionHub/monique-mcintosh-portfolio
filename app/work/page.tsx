import type { Metadata } from "next";
import { clients } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Speaking, training, community work, and clients from Monique McIntosh’s site.",
};

const sections: { title: string; items: { name: string; href?: string }[] }[] = [
  {
    title: "Speaking features",
    items: [
      { name: "Woman Up: Build That Brand, Girl Webinar" },
      { name: "Amplify Studios: The Social Square | The Future of Creator Monetization" },
      { name: "LIAJA | Personal Branding For Librarians" },
      { name: "PR Etc | Intro To Digital PR" },
      { name: "JTDA: Biztech 2023 Techfusion | Fintech Panel Innovating Finance" },
      {
        name: "Recording on YouTube",
        href: "https://www.youtube.com/watch?v=FnoeTKZHyYU&t=34s",
      },
      {
        name: "Recording on Google Drive",
        href: "https://drive.google.com/file/d/1ldARr2AjLV-ku6QGXOR_aXSEC3kDrcxE/view?usp=sharing",
      },
    ],
  },
  {
    title: "Speaking",
    items: [
      { name: "Amplified Mentorship, powered by Red Stripe Corporate, 2023" },
      { name: "The Social Square | The Future of Creator Monetization, 2023" },
      { name: "Career Talk | St Hugh’s High School, 2023" },
    ],
  },
  {
    title: "Hosting, podcasts and interviews",
    items: [
      { name: "UTECH FMA Virtual Meeting, guest speaker" },
      { name: "She’s the Boss — Female Entrepreneur Stories / Tech Know Talk" },
      { name: "Royal Optimist Club of Kingston — Let’s Talk: Digital Income Hacking, 26 October 2021" },
      { name: "Biztech Conference — Unleashing The Power of Tech in The Caribbean, Innovation in Marketing" },
      { name: "Innovation Hub Lunch & Learn — Power Your Creative Business, 13 January 2021" },
      { name: "Rotaract — From Day to Vision: Finding Your Place in a Digital Space" },
      {
        name: "YouTube recording from this page",
        href: "https://www.youtube.com/watch?v=Jf0q0BDIe_s&t=329s",
      },
      {
        name: "Second YouTube recording from this page",
        href: "https://www.youtube.com/watch?v=7UxCgLB_b3Y",
      },
    ],
  },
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

export default function WorkPage() {
  return (
    <div className="wrap">
      <header className="page-hero">
        <p className="kicker">Work</p>
        <h1>Speaking, training, and the brands on the site.</h1>
        <p>
          These are the pages of her existing website: portfolio, speaking,
          hosting, digital training, community outreach, clients, and client
          features. Two recordings on the speaking page are linked, without a
          label tying each file to one talk.
        </p>
      </header>
      <div className="case-list">
        {sections.map((section) => (
          <article className="case" key={section.title}>
            <div>
              <h3>{section.title}</h3>
            </div>
            <ul>
              {section.items.map((item) => (
                <li key={item.name}>
                  {item.href ? <a href={item.href}>{item.name}</a> : item.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <header className="page-hero">
        <h2>Clients served</h2>
      </header>
      <div className="cards" style={{ paddingBottom: "3rem" }}>
        {clients.map((name) => (
          <article className="card" key={name}>
            <h3>{name}</h3>
          </article>
        ))}
      </div>
    </div>
  );
}
