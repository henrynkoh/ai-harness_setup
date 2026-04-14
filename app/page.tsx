"use client";

import { useEffect, useState } from "react";

type DayPlan = {
  id: string;
  day: string;
  title: string;
  blocks: string[];
  deliverable: string;
};

const dailyCurriculum: DayPlan[] = [
  {
    id: "day-1",
    day: "Day 1",
    title: "Foundation Setup",
    blocks: [
      "Welcome, cohort intros, and practical recap of the empty-project-first setup flow.",
      "Create account structure: Account -> Organization -> Project for each startup.",
      "Configure Git, secret manager, and cloud connectors.",
      "Install and validate Harness Delegate (Kubernetes or Docker).",
    ],
    deliverable:
      "Working Harness project with validated Git and cloud connectivity plus a running delegate.",
  },
  {
    id: "day-2",
    day: "Day 2",
    title: "CI Pipeline Build",
    blocks: [
      "Define Services and artifacts from each startup repository.",
      "Create dev/staging/prod environments and infrastructure definitions.",
      "Build first CI pipeline using visual editor and YAML.",
      "Configure trigger on PR or merge to run tests and publish artifact.",
    ],
    deliverable:
      "CI pipeline that runs tests and publishes a reusable artifact for each team.",
  },
  {
    id: "day-3",
    day: "Day 3",
    title: "CD Pipeline and First Deployment",
    blocks: [
      "Create CD stages with approvals and deployment steps.",
      "Deploy Day 2 artifact into test infrastructure.",
      "Add input sets, templates, triggers, and rollback strategy.",
      "Implement RBAC and secret governance controls.",
    ],
    deliverable:
      "End-to-end CD pipeline deploying each startup's app to a live environment.",
  },
  {
    id: "day-4",
    day: "Day 4",
    title: "Reliability and Optimization",
    blocks: [
      "Feature flags and controlled progressive delivery.",
      "Continuous verification and service reliability checks.",
      "Template and cost optimization for repeatable startup workflows.",
      "Cross-startup peer review with production-readiness checklist.",
    ],
    deliverable:
      "Production-ready pipeline with observability and at least one verification or flagging step.",
  },
  {
    id: "day-5",
    day: "Day 5",
    title: "Go-Live and Sustainability",
    blocks: [
      "Final hardening and production deployment dry run.",
      "Cohort demos: empty project to live pipeline journey.",
      "Governance workshop for onboarding and audit readiness.",
      "Seattle ecosystem next steps, office hours, and support channel setup.",
    ],
    deliverable:
      "Live Harness-powered CI/CD flow and runbook that the startup can operate independently.",
  },
];

const navSections = [
  { id: "overview", label: "Overview" },
  { id: "goals", label: "Program Goals" },
  { id: "logistics", label: "Logistics" },
  { id: "prerequisites", label: "Prerequisites" },
  { id: "curriculum", label: "Curriculum" },
  ...dailyCurriculum.map((day) => ({ id: day.id, label: `${day.day}` })),
  { id: "checklist", label: "Operations Checklist" },
  { id: "support", label: "Post-Week Support" },
];

export default function Home() {
  const programGoals = [
    "Every startup leaves with a working Harness project that includes at least one CI pipeline and one CD pipeline.",
    "Teams understand account setup, connectors, delegates, services, environments, triggers, templates, rollbacks, and governance.",
    "The cohort builds a shared Seattle DevOps support network for practical post-week execution.",
  ];

  const prerequisites = [
    "Harness account created at app.harness.io (free tier).",
    "GitHub or GitLab repository with a deployable app or service.",
    "Basic cloud access (AWS, Azure, or GCP free tier).",
    "Laptop with Docker and local development tools installed.",
    "Watch the reference video before day one and note blockers.",
  ];

  const logistics = [
    "Duration: Monday to Friday, 9:00 AM to 4:30 PM PDT.",
    "Format: Hybrid with Seattle in-person base plus Zoom support.",
    "Cohort: 6 to 10 selected startups, ideally 2 to 3 participants per team.",
    "Facilitation: Lead instructor plus one to two technical assistants.",
    "Program output: Shared templates, recordings, and a six-week office-hours cadence.",
  ];

  const implementationChecklist = [
    "Select 6 to 10 startup teams and confirm cloud access readiness.",
    "Provision venue and hybrid meeting setup for one full week.",
    "Collect all repositories and stack details before Day 1.",
    "Run baseline readiness checks (repo, Dockerfile, deploy target, credentials).",
    "Track daily deliverables using a common runbook template.",
    "Hold Friday demo review and publish post-week action items.",
  ];

  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: [0.2, 0.5, 0.8],
      },
    );

    navSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="scroll-smooth bg-slate-950 text-white">
      <div className="mx-auto grid min-h-screen w-full max-w-[1500px] gap-6 px-4 py-6 md:grid-cols-[280px_1fr]">
        <aside className="top-6 h-fit rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:sticky">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
            Navigate Curriculum
          </h2>
          <nav className="mt-3 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
            <ul className="space-y-2">
              {navSections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`block rounded-lg px-3 py-2 text-sm transition ${
                      activeSection === item.id
                        ? "bg-cyan-400/20 text-cyan-200"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="space-y-6 pb-20">
          <section
            id="overview"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-fuchsia-300/30 bg-gradient-to-br from-violet-600/40 via-indigo-600/30 to-cyan-500/30 p-8 shadow-2xl shadow-indigo-900/30"
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Seattle Startup Cohort
            </p>
            <h1 className="text-3xl font-black tracking-tight md:text-5xl">
              One-Week Hands-On Harness Setup Curriculum
            </h1>
            <p className="mt-4 max-w-4xl text-base leading-7 text-slate-100 md:text-lg">
              From empty project to production-ready CI/CD in one week. This
              landing page presents a practical, visual, step-by-step execution
              model for selected Seattle-area startups.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-2xl font-bold text-cyan-200">5</p>
                <p className="text-sm text-slate-200">Days of Execution</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-2xl font-bold text-pink-200">6-10</p>
                <p className="text-sm text-slate-200">Startup Teams</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-2xl font-bold text-emerald-200">2+</p>
                <p className="text-sm text-slate-200">Live Pipelines Per Team</p>
              </div>
            </div>
          </section>

          <section
            id="goals"
            className="scroll-mt-24 rounded-3xl border border-cyan-300/20 bg-slate-900/70 p-6"
          >
            <h2 className="text-2xl font-bold text-cyan-200">Program Goals</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {programGoals.map((goal) => (
                <article
                  key={goal}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/15 to-blue-500/10 p-4"
                >
                  <p className="text-sm leading-6 text-slate-100">{goal}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="logistics"
            className="scroll-mt-24 rounded-3xl border border-purple-300/20 bg-slate-900/70 p-6"
          >
            <h2 className="text-2xl font-bold text-violet-200">Logistics</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {logistics.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-100"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="prerequisites"
            className="scroll-mt-24 rounded-3xl border border-emerald-300/20 bg-slate-900/70 p-6"
          >
            <h2 className="text-2xl font-bold text-emerald-200">Prerequisites</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {prerequisites.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 p-4 text-sm text-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section
            id="curriculum"
            className="scroll-mt-24 rounded-3xl border border-pink-300/20 bg-slate-900/70 p-6"
          >
            <h2 className="text-2xl font-bold text-pink-200">
              Daily Execution Curriculum
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Click each day from the left sidebar to jump directly.
            </p>
          </section>

          {dailyCurriculum.map((dayInfo) => (
            <section
              id={dayInfo.id}
              key={dayInfo.id}
              className="scroll-mt-24 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-yellow-200">
                  {dayInfo.day}: {dayInfo.title}
                </h3>
                <span className="rounded-full bg-yellow-300/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-yellow-100">
                  Daily Lab
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-100">
                {dayInfo.blocks.map((block) => (
                  <li
                    key={block}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                  >
                    {block}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-yellow-200/10 p-4 text-sm text-yellow-50">
                <strong>Daily Deliverable:</strong> {dayInfo.deliverable}
              </div>
            </section>
          ))}

          <section
            id="checklist"
            className="scroll-mt-24 rounded-3xl border border-orange-300/20 bg-slate-900/70 p-6"
          >
            <h2 className="text-2xl font-bold text-orange-200">
              Program Operations Checklist
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {implementationChecklist.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-orange-200/20 bg-orange-500/10 p-4 text-sm text-slate-100"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="support"
            className="scroll-mt-24 rounded-3xl border border-cyan-200/20 bg-gradient-to-r from-slate-900 to-cyan-950/60 p-6"
          >
            <h2 className="text-2xl font-bold text-cyan-200">
              Post-Week Support Model
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-100">
              Keep momentum with a private cohort Slack channel, bi-weekly
              office hours for weeks 2 to 6, and shared reusable templates for
              Next.js, FastAPI, Spring Boot, and common startup stacks.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              This page acts as an interactive facilitator dashboard and
              participant guide for the complete Seattle cohort journey.
            </p>
          </section>
        </main>
      </div>

      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-700/40 transition hover:scale-105"
        aria-label="Open GitHub"
      >
        View on GitHub
      </a>
    </div>
  );
}
