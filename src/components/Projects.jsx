import React from "react";
import { motion } from "framer-motion";
import SectionTag from "./SectionTag";
import SectionDivider from "./SectionDivider";
import Reveal from "./Reveal";
import { getSectionColor } from "../theme/sectionColors";

const projects = [
  {
    title: "Healthcare App",
    description:
      "A patient-provider communication platform for secure messaging, appointment scheduling, and operational coordination across web and mobile. REST APIs in Node.js and Python sit on PostgreSQL, containerised and deployed on AWS ECS with Fargate and EC2 behind a load balancer, with horizontal auto-scaling for peak traffic. Stripe consultation payments use PaymentIntents and webhook confirmation; Lambda, SNS, and SES handle scheduling and notifications with retries and structured logging. Patient data is protected with Secrets Manager, CloudFront signed URLs, Cloudflare WAF, and role-based authentication. CI/CD includes security gates and code-quality checks.",
    tech: ["Node.js", "Python", "React", "PostgreSQL", "Stripe", "Redis", "AWS", "Cloudflare", "CI/CD"],
  },
  {
    title: "SchedAssist SaaS",
    description:
      "An end-to-end clinic management portal with live appointment scheduling, automated WhatsApp/SMS reminders, dynamic per-clinic theming, and chatbot workflows that lifted administrative productivity by 40%. Real-time booking includes slot availability and double-booking prevention. Reminders use scheduled background jobs with delivery-status webhooks and retry handling. Stripe subscription billing covers plan activation, failed payments, and cancellations. Chatbot workflows handle booking, rescheduling, and FAQs on Node.js REST APIs with Redis caching, deployed on AWS with CI/CD.",
    tech: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe", "WhatsApp", "SMS", "AWS"],
  },
  {
    title: "Pulse QA",
    description:
      "A test automation platform with a React, Redux, and Material UI front end for drag-and-drop test-case building and script editing (dnd-kit, CodeMirror), paired with a Java backend and web and mobile execution engines. AI features in Python (FastAPI) include a chat assistant that analyses test runs and suggests fixes, plus AI-generated reports after each run and automatic project and table creation to cut manual setup. It supports regression, smoke, and sanity suites across web and mobile, with parallel execution and CI/CD integration, containerised with Docker and deployed on AWS ECS with Fargate.",
    tech: ["React", "Redux", "Material UI", "dnd-kit", "CodeMirror", "Java", "Python", "FastAPI", "MongoDB", "Docker", "AWS"],
  },
  {
    title: "Load Testing Platform",
    description:
      "A full-stack platform to configure, run, and monitor load and UI tests from the browser. Python (FastAPI) auto-generates Locust scripts per project and runs them asynchronously with retry and stop controls, then parses per-endpoint metrics — request and failure counts, min/median/average/max response time, requests/sec — into MongoDB for an ApexCharts reporting dashboard. Selenium- and Katalon-driven UI testing covers regression, smoke, and sanity checks, with JWT-based user, project, and invite management on AWS EC2 and Secrets Manager. JMeter sits alongside Locust in the load toolkit.",
    tech: ["Python", "FastAPI", "MongoDB", "React", "Vite", "ApexCharts", "Locust", "JMeter", "Selenium", "Katalon", "JWT", "AWS"],
  },
  {
    title: "Decision Pulse AI",
    description:
      "An AI-powered analytics product with a React chat interface, backed by Python (FastAPI) services and MongoDB, that generates charts and insights from natural-language queries. Drag-and-drop dashboards sit on ML models that detect anomalies, trends, and outliers. It suggests relevant KPIs from the dataset schema and business domain, embeds into other web apps through an iFrame or SDK, and is protected on AWS with Cloudflare WAF and DDoS protection.",
    tech: ["React", "Python", "FastAPI", "MongoDB", "AI/ML", "iFrame/SDK", "AWS", "Cloudflare"],
  },
  {
    title: "Custom Power BI Visuals",
    description:
      "Interactive Power BI visuals built with TypeScript, D3.js, and the Power BI Visuals API for retail, pricing, and supply chain analytics. The set includes a price elasticity heatmap, a promo projection chart for sales and brand-awareness planning, cohort analysis with configurable groupings, and Sankey plus supply-chain charts with interactive filtering and tooltips.",
    tech: ["TypeScript", "D3.js", "Power BI Visuals API"],
  },
  {
    title: "E-commerce Website",
    description:
      "A responsive online store covering landing, contact, thank-you, and career pages, plus shop and admin flows with user login sessions. Product image upload includes file-type checks, forms are protected against CSRF, and login-protected CRUD APIs were built in Node.js, Express, and MongoDB and tested in Postman.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB", "EJS", "Postman"],
  },
  {
    title: "Personal Portfolio",
    description:
      "This site — first built as a one-month Grappltech project (certificate received) to present background, skills, and contact details, then expanded. A responsive single-page layout with a typed headline, smooth-scroll navigation, animated sections, a projects timeline, a validated React Hook Form and Axios contact flow, and an in-browser assistant with Web Speech API voice support. Deployed to GitHub Pages.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "React Hook Form", "Web Speech API", "GitHub Pages"],
  },
  {
    title: "Doctor Management System",
    description:
      "A healthcare appointment system with a centralised Express backend and a React front end, documented and tested in Postman. Twilio and Microsoft Teams are wired in for appointment communication and notifications.",
    tech: ["Node.js", "Express", "React", "Twilio", "Microsoft Teams", "Postman"],
  },
  {
    title: "Question Game",
    description:
      "Fake Answer Party — a real-time multiplayer bluffing game. Multiple game modes run on a server-authoritative flow: create room, join, submit, vote, results. An AI-assisted question generator scales the question bank. React and Vite on the front, Express and Socket.IO for live rooms, PostgreSQL via Supabase, deployed on Vercel and Railway/Render.",
    tech: ["React", "Vite", "Express", "Socket.IO", "PostgreSQL", "Supabase"],
  },
  {
    title: "ChorKaun",
    description:
      "A real-time multiplayer card game with room-based play, six-digit join codes, rejoin after disconnect, public matchmaking, and a persistent leaderboard. In-game push-to-talk voice sits on top of React, Express, Socket.IO, and SQLite, containerised with Docker and deployed live on Render.",
    tech: ["React", "Vite", "Express", "Socket.IO", "SQLite", "Docker", "Render"],
  },
  {
    title: "Currency Converter",
    description:
      "A responsive multi-currency converter with real-time exchange rates and input validation, built in React with a public exchange-rate API and CSS Flexbox.",
    tech: ["React", "Exchange-rate API", "CSS", "Flexbox"],
  },
];

function Projects() {
  const color = getSectionColor("projects");

  return (
    <section name="projects" className="relative overflow-hidden">
      <SectionDivider color={color} />
      <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_100%,#3a2a1f_0%,#241a14_35%,#1C1714_65%)]"></div>
      <div className="absolute top-1/4 right-0 w-[28rem] h-[28rem] bg-coffee/50 rounded-full blur-[160px]"></div>

      <div className="relative max-w-screen-2xl container mx-auto px-4 md:px-20 py-20 md:py-28">
        <SectionTag index="04" label="What I've Built" color={color} />
        <Reveal>
          <h2 className="section-heading">Projects</h2>
        </Reveal>

        <div className="relative mt-12 pl-8 md:pl-10">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              transformOrigin: "top",
              background: `linear-gradient(to bottom, ${color}, transparent)`,
            }}
            className="absolute left-0 top-0 bottom-0 w-px"
          ></motion.div>

          <div className="space-y-10">
            {projects.map(({ title, description, tech }, idx) => (
              <Reveal key={title} delay={idx * 0.06} y={20}>
                <div className="relative">
                  <span
                    style={{
                      background: color,
                      boxShadow: `0 0 14px ${color}cc`,
                    }}
                    className="absolute -left-8 md:-left-10 top-2 w-3.5 h-3.5 rounded-full"
                  ></span>
                  <div
                    style={{ "--accent": color }}
                    className="glass-card p-6 md:p-8 hover:border-[var(--accent)]/50 transition-colors duration-300"
                  >
                    <h3 className="font-display text-2xl font-bold text-cream mb-3">
                      {title}
                    </h3>
                    <p className="text-cream/70 leading-relaxed text-sm md:text-base">
                      {description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-cream/15 bg-cream/[0.04] px-2.5 py-1 text-[0.7rem] font-medium text-cream/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
