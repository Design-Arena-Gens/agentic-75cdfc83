type TrendDirection = "up" | "neutral" | "down";

export default function Home() {
  const profile = {
    name: "Avery Parker",
    title: "Product Designer & Full-Stack Developer",
    summary:
      "Crafting end-to-end product experiences that balance business goals, technical feasibility, and delightful human-centered design.",
    highlights: [
      "Guided 3 cross-functional squads through discovery → launch loops in 2024",
      "Trusted to untangle complex product ecosystems & ship clear outcomes",
    ],
  };

  const metrics: {
    label: string;
    value: string;
    trend: string;
    trendDirection: TrendDirection;
    detail: string;
  }[] = [
    {
      label: "Shipped Releases",
      value: "38",
      trend: "+4 this year",
      trendDirection: "up" as const,
      detail: "SaaS platforms, B2B productivity, consumer mobile",
    },
    {
      label: "Experience",
      value: "8 yrs",
      trend: "Multi-domain",
      trendDirection: "neutral" as const,
      detail: "Product strategy, UX research, engineering leadership",
    },
    {
      label: "Team Impact",
      value: "92",
      trend: "NPS among peers",
      trendDirection: "up" as const,
      detail: "Positive feedback on clarity, mentorship & delivery velocity",
    },
    {
      label: "Focus Time",
      value: "68%",
      trend: "↑ 12% YoY",
      trendDirection: "up" as const,
      detail: "Improved by building async rituals & delegation systems",
    },
  ];

  const experiences = [
    {
      role: "Lead Product Designer",
      company: "Northbeam Intelligence",
      timeframe: "2022 — Present",
      location: "Remote • North America",
      summary:
        "Owning the end-to-end customer journey for a growth analytics platform used by 3,500+ merchants. Built a modular design system and partnered with engineering to reduce release cycle time by 28%.",
      tags: ["Design systems", "Analytics UX", "Design leadership"],
    },
    {
      role: "Senior Product Engineer",
      company: "Lumen Labs",
      timeframe: "2019 — 2022",
      location: "Austin, TX",
      summary:
        "Led a pod blending experimentation, full-stack dev, and UX research. Introduced an experimentation pipeline that increased qualified conversions 41% without increasing spend.",
      tags: ["React/Next.js", "Growth experiments", "Customer discovery"],
    },
    {
      role: "Product Designer",
      company: "Wavelength Health",
      timeframe: "2016 — 2019",
      location: "Boston, MA",
      summary:
        "Shipped patient-facing mobile and clinician dashboards for a telehealth platform. Re-architected navigation and care plan flows, lowering clinician onboarding time from 3 weeks to 4 days.",
      tags: ["Service design", "Accessibility", "Mobile UI"],
    },
  ];

  const focusAreas = [
    {
      status: "In Flight",
      title: "Narrative dashboards",
      description:
        "Turning fragmented analytics into insight-forward stories backed by mixed-method research and data storytelling.",
    },
    {
      status: "Experimenting",
      title: "UX telemetry tooling",
      description:
        "Designing instrumentation dashboards that tie UX signals to product KPIs for faster prioritization decisions.",
    },
    {
      status: "Exploring",
      title: "Agentic workflows",
      description:
        "Prototyping AI-assisted flows that augment product teams while preserving control, trust, and context sharing.",
    },
  ];

  const timeline = [
    {
      date: "2024",
      title: "Repositioned analytics platform around 'growth clarity'",
      description:
        "Led a cross-disciplinary squad that reframed product messaging, condensed scattered dashboards into story-driven narratives, and launched live coaching to move retention +19%.",
    },
    {
      date: "2023",
      title: "Rolled out design system v2",
      description:
        "Created a token-based system with code parity, shrinking UI debt by 63% and standardizing accessibility baselines across web and mobile.",
    },
    {
      date: "2021",
      title: "Built experimentation operating cadence",
      description:
        "Introduced guardrails, hypotheses scorecards, and automated release review. Pod velocity doubled while sustaining statistical rigor.",
    },
    {
      date: "2018",
      title: "Shipped clinician-first care planning suite",
      description:
        "Partnered with clinical leads to redesign complex workflows, enabling faster onboarding and 24/7 care coordination visibility.",
    },
  ];

  const skills = [
    {
      group: "Product & Strategy",
      items: [
        { name: "Product discovery", value: 92 },
        { name: "Roadmapping & OKRs", value: 88 },
        { name: "Stakeholder facilitation", value: 86 },
      ],
    },
    {
      group: "Design Craft",
      items: [
        { name: "Experience architecture", value: 91 },
        { name: "Interaction design", value: 89 },
        { name: "Design systems", value: 94 },
      ],
    },
    {
      group: "Technical Execution",
      items: [
        { name: "TypeScript / React", value: 87 },
        { name: "Next.js & API design", value: 84 },
        { name: "Analytics & dashboards", value: 90 },
      ],
    },
  ];

  const projects = [
    {
      name: "Northbeam Narrative Dashboards",
      description:
        "Reimagined the analytics experience into story-driven lanes blending quantitative insights with qualitative calls-to-action, improving executive adoption by 3.2×.",
      links: [
        { label: "Case study", href: "https://northbeam.ai" },
        { label: "System tokens", href: "https://northbeam.ai/system" },
      ],
      tags: ["Analytics", "Design systems", "Storytelling"],
    },
    {
      name: "Flow Orchestrator",
      description:
        "An internal tool that maps end-to-end customer journeys and flags friction loops. Reduced handoff gaps by 47% and powers weekly leadership reviews.",
      links: [{ label: "Playbook", href: "https://floworch.dev/playbook" }],
      tags: ["Service design", "Research ops", "Automation"],
    },
    {
      name: "Focus Time Radar",
      description:
        "Lightweight app tracking availability & energy signals to protect maker time across teams while surfacing async rituals.",
      links: [{ label: "Prototype", href: "https://focusradar.app" }],
      tags: ["Next.js", "Process design", "Insight ops"],
    },
  ];

  const footerLinks = [
    { label: "Email", href: "mailto:avery@craftdash.design" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/averyparker" },
    { label: "Read.cv", href: "https://read.cv/avery" },
  ];

  return (
    <main>
      <div className="page">
        <header className="header">
          <div className="header-primary">
            <span className="pill">Product Experience Dashboard</span>
            <h1 className="header-title">{profile.name}</h1>
            <p className="header-subtitle">{profile.summary}</p>
            <div className="header-actions">
              <a className="button button--primary" href="mailto:avery@craftdash.design">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 7l8 5 8-5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="4"
                    y="5"
                    width="16"
                    height="14"
                    rx="2.4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                Connect
              </a>
              <a className="button" href="https://read.cv/avery" target="_blank">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6h12v12H6z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path d="M9 10h6M9 14h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                View Resume
              </a>
            </div>
          </div>
          <aside className="header-secondary">
            <div className="spotlight">
              <span className="spotlight-label">Now focused on</span>
              <span className="spotlight-value">
                Reshaping growth analytics into narrative insight engines.
              </span>
            </div>
            <div className="spotlight">
              <span className="spotlight-label">Highlights</span>
              <div className="spotlight-badges">
                {profile.highlights.map((highlight) => (
                  <span className="badge" key={highlight}>
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </header>

        <section className="section">
          <div className="section-heading">
            <h2 className="section-title">Experience Metrics</h2>
            <p className="section-subtitle">
              Signals from recent work across strategy, design, and delivery.
            </p>
          </div>
          <div className="metrics-grid">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <span className="metric-title">{metric.label}</span>
                <span className="metric-value">{metric.value}</span>
                <span
                  className={`metric-trend ${metric.trendDirection === "down" ? "trend-down" : ""}`}
                >
                  {metric.trend}
                </span>
                <p className="section-subtitle">{metric.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2 className="section-title">Roles & Outcomes</h2>
            <p className="section-subtitle">
              Partnered with founders and product leaders to move key metrics through research-led
              execution.
            </p>
          </div>
          <div className="experience-grid">
            {experiences.map((experience) => (
              <article className="experience-card" key={experience.company}>
                <div className="experience-meta">
                  <span className="pill">{experience.role}</span>
                  <span>{experience.company}</span>
                  <span>{experience.timeframe}</span>
                  <span>{experience.location}</span>
                </div>
                <p className="experience-description">{experience.summary}</p>
                <div className="tags">
                  {experience.tags.map((tag) => (
                    <span className="badge" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2 className="section-title">Momentum Roadmap</h2>
            <p className="section-subtitle">
              Current priorities guiding exploration, experimentation, and partnerships this
              quarter.
            </p>
          </div>
          <div className="roadmap">
            {focusAreas.map((item) => (
              <article className="roadmap-item" key={item.title}>
                <span className="roadmap-status">{item.status}</span>
                <h3 className="roadmap-title">{item.title}</h3>
                <p className="roadmap-description">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2 className="section-title">Timeline Highlights</h2>
            <p className="section-subtitle">
              Milestones that shaped craft, leadership style, and system thinking.
            </p>
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <div className="timeline-item" key={item.title}>
                <div>
                  <div className="timeline-bubble" />
                  <span className="timeline-date">{item.date}</span>
                </div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2 className="section-title">Skill Map</h2>
            <p className="section-subtitle">
              Blending strategic insight, design craft, and technical execution.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skillGroup) => (
              <article className="skills-card" key={skillGroup.group}>
                <h3 className="roadmap-title">{skillGroup.group}</h3>
                <div className="skills-list">
                  {skillGroup.items.map((skill) => (
                    <div className="skill-row" key={skill.name}>
                      <div className="skill-name-row">
                        <span>{skill.name}</span>
                        <span>{skill.value}%</span>
                      </div>
                      <div className="skill-bar">
                        <div className="skill-bar-fill" style={{ width: `${skill.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2 className="section-title">Recent Initiatives</h2>
            <p className="section-subtitle">
              Selected projects illustrating depth across research, design, and build.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="badge" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a
                      className="button"
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer">
          <span>
            Operating at the intersection of systems thinking, service design, and human
            storytelling.
          </span>
          <div className="footer-links">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
