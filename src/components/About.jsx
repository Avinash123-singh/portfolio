import React from "react";
import SectionTag from "./SectionTag";
import SectionDivider from "./SectionDivider";
import Reveal from "./Reveal";
import { getSectionColor } from "../theme/sectionColors";

function About() {
  return (
    <section name="about" className="relative overflow-hidden">
      <SectionDivider color={getSectionColor("about")} />
      <div className="absolute inset-0 bg-[radial-gradient(90%_120%_at_85%_0%,#4a1420_0%,#2a0f14_30%,#1C1714_65%)]"></div>
      <div className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-burgundy rounded-full blur-[160px]"></div>
      <div className="absolute bottom-0 left-0 w-[24rem] h-[24rem] bg-teal/30 rounded-full blur-[150px]"></div>

      <div className="relative max-w-screen-2xl container mx-auto px-4 md:px-20 py-20 md:py-28">
        <SectionTag index="02" label="Background" color={getSectionColor("about")} />
        <Reveal>
          <h2 className="section-heading">
            Engineering that holds up{" "}
            <span className="text-lime">in production</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <Reveal delay={0.05} className="md:col-span-2">
            <div className="glass-card p-8 h-full">
              <h3 className="font-display text-xl font-semibold text-lime mb-4">
                The Short Version
              </h3>
              <p className="text-cream/75 leading-relaxed">
                I work the full feature lifecycle — UI, API, and database
                design through cloud deployment and production troubleshooting.
                Strong in React and TypeScript on the front end; Node.js,
                Python, Express, and FastAPI on the back; PostgreSQL, MongoDB,
                and Redis for data. Services go out containerised with Docker
                and CI/CD on AWS (ECS, Fargate, EC2, Lambda), secured with
                Secrets Manager and Cloudflare.
              </p>
              <p className="text-cream/75 leading-relaxed mt-4">
                That has covered healthcare and clinic SaaS, test-automation
                and load-testing platforms, AI chat for test analysis,
                natural-language-to-chart analytics, ML-based anomaly
                detection, Stripe payments, WhatsApp/SMS integrations, and
                custom Power BI visuals with D3.js — plus real-time multiplayer
                apps shipped independently. The common thread is systems where
                a bug shows up as a stack trace at 2am rather than a
                misaligned button.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-card p-8 bg-teal/20 h-full">
              <h3 className="font-display text-xl font-semibold text-lime mb-4">
                What I Bring
              </h3>
              <ul className="space-y-3 text-cream/75 text-sm">
                <li>▸ End-to-end ownership, from schema to UI</li>
                <li>▸ REST APIs, FastAPI, and JWT access</li>
                <li>▸ Real-time apps with Socket.IO</li>
                <li>▸ Power BI custom visuals &amp; D3.js</li>
                <li>▸ Docker, CI/CD, and AWS deploys</li>
                <li>▸ Applied AI, testing, and load profiling</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="glass-card p-8 border-l-2 border-lime bg-burgundy/30">
            <h3 className="font-display text-xl font-semibold text-lime mb-3">
              How I Work
            </h3>
            <p className="text-cream/80 leading-relaxed">
              I would rather ship something small that works every time than
              something large that mostly does. In practice that means starting
              from the failure cases, keeping the code obvious enough that the
              next person can change it safely, and being honest about
              trade-offs and timelines early rather than late. Good software is
              mostly a long series of unglamorous decisions made carefully.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
