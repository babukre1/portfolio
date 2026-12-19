import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "./projects/projects";
import { SiteFooter, SiteHeader, links } from "./site-chrome";

const stack = ["Node.js", "NestJS", "Express", "Next.js", "React", "Flutter", "PostgreSQL", "MongoDB", "Prisma", "Docker", "Kubernetes", "Python", "Go"];

const capabilities = [
  { area: "Backend", detail: "REST APIs, authentication, roles and the business workflows behind them.", tools: ["Node.js", "Express", "NestJS", "Prisma"] },
  { area: "Frontend", detail: "Admin dashboards and public-facing web apps.", tools: ["React", "Next.js"] },
  { area: "Mobile", detail: "Apps for customers, suppliers and managers on the same backend.", tools: ["Flutter"] },
  { area: "Databases", detail: "Data models for multi-role systems with central records.", tools: ["PostgreSQL", "MongoDB"] },
  { area: "Delivery", detail: "Version control, containers, pipelines and deployment.", tools: ["Git", "Docker", "CI/CD", "Kubernetes"] },
];

const stats = [
  { value: "2×", label: "First place, SomNOG Software Development Track" },
  { value: String(projects.length), label: "Systems shipped, from public services to business tools" },
  { value: "2", label: "Engineering roles, at Fiddo Technology and Tabaarak ICT" },
  { value: "3", label: "Layers I work across: web, mobile and backend" },
];

const experience = [
  {
    role: "Software Engineer",
    company: "Fiddo Technology",
    place: "Nairobi, Kenya",
    period: "Present",
    points: [
      <>Contributing to an internal Mini ERP system used to manage business operations.</>,
      <>Building backend APIs and internal business workflows.</>,
      <>Contributing to database design and developing administrative interfaces for internal operations.</>,
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Tabaarak ICT Solutions",
    place: "Mogadishu, Somalia",
    period: "6 months",
    points: [
      <>Built and contributed to real-world web and mobile software with the engineering team.</>,
      <>Worked on the <Link href="/projects/somfuel">Fuel Price Tracking System</Link> across admin web, supplier app, consumer app, and backend API.</>,
      <>Worked on the <Link href="/projects/hall-booking">Hall Booking System</Link> across admin web, manager app, customer app, and backend API.</>,
      <>Gained hands-on experience with REST APIs, databases, authentication, deployment, and Git collaboration.</>,
    ],
  },
];

const awards = [
  { year: "2025", event: "SomNOG8", detail: "Software Development Track", result: "1st place", href: "/projects/vehicle-registration" },
  { year: "2024", event: "SomNOG7", detail: "Software Development Track", result: "1st place", href: "/projects/property-registration" },
  { year: "2025", event: "PyCon Somalia", detail: "Conference", result: "Participant" },
  { year: "2025", event: "MTI Institute", detail: "Hackathon", result: "Participant" },
  { year: "2024", event: "PyCon Somalia", detail: "Conference", result: "Participant" },
];

function ProjectMedia({ project }: { project: Project }) {
  if (project.previewPhones) {
    return (
      <div className="work-media phones">
        {project.previewPhones.map((screen) => (
          <span className="phone-frame" key={screen.src}><Image src={screen.src} alt={screen.alt} fill sizes="(max-width: 760px) 28vw, 150px" /></span>
        ))}
      </div>
    );
  }
  if (project.cover) {
    return (
      <div className="work-media web">
        <span className="web-frame"><Image src={project.cover.src} alt={project.cover.alt} fill sizes="(max-width: 760px) 86vw, 520px" /></span>
      </div>
    );
  }
  return (
    <div className="work-media diagram" role="img" aria-label="Admin web, manager app and customer app all use one backend API and database">
      <div className="diagram-row">
        <span>Admin web<small>React</small></span>
        <span>Manager app<small>Flutter</small></span>
        <span>Customer app<small>Flutter</small></span>
      </div>
      <div className="diagram-core">Backend API<small>Express · Prisma · PostgreSQL</small></div>
    </div>
  );
}

const featured = projects[0];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="hero section" id="home">
          <div className="hero-intro">
            <p className="available"><span aria-hidden="true" /> Available for new opportunities</p>
            <div className="hero-id">
              <Image src="/profile.png" alt="" width={52} height={52} priority />
              <div>
                <h1>Abubakar Ali Abdulle</h1>
                <p>Software Engineer · Nairobi, Kenya</p>
              </div>
            </div>
            <p className="hero-headline">
              I build practical web, mobile and backend systems <span className="dim">— from digital-government services to internal business tools.</span>
            </p>
            <p className="hero-summary">Currently at Fiddo Technology, working on backend APIs, database design and admin interfaces for an internal ERP.</p>
            <div className="hero-actions">
              <a className="btn-dark" href="#projects">See my work <ArrowRight size={16} aria-hidden="true" /></a>
              <a className="btn-light" href={links.cv} download>Download résumé</a>
            </div>
          </div>

          <Link className="hero-feature" href={`/projects/${featured.slug}`}>
            <span className="feature-label">Featured project</span>
            <span className="feature-shot">
              {featured.cover && <Image src={featured.cover.src} alt={featured.cover.alt} fill priority sizes="(max-width: 960px) 90vw, 480px" />}
            </span>
            <span className="feature-body">
              {featured.award && <span className="tag-won">{featured.award}</span>}
              <strong>{featured.title}</strong>
              <span className="feature-summary">{featured.summary}</span>
              <span className="feature-link">Read the case study <ArrowUpRight size={16} aria-hidden="true" /></span>
            </span>
          </Link>
        </section>

        <div className="stack-strip section" aria-label="Technologies I use">
          {stack.map((t) => <span key={t}>{t}</span>)}
        </div>

        {/* About */}
        <section className="section about" id="about" aria-labelledby="about-title">
          <Eyebrow>About me</Eyebrow>
          <h2 id="about-title" className="statement">
            I focus on building practical digital systems across web, mobile and backend, <span className="dim">and I&apos;ve led two award-winning digital-government projects through SomNOG.</span>
          </h2>
          <div className="stats">
            {stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>

          <ol className="capabilities">
            {capabilities.map((c, i) => (
              <li key={c.area}>
                <span className="cap-num">[{String(i + 1).padStart(2, "0")}]</span>
                <div className="cap-text"><h3>{c.area}</h3><p>{c.detail}</p></div>
                <ul className="chips">{c.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        <section className="section work" id="projects" aria-labelledby="projects-title">
          <div className="center-head">
            <Eyebrow>Best projects</Eyebrow>
            <h2 id="projects-title">Selected Work</h2>
            <p>Real systems, from digital-government platforms to business tools. Open any project for screenshots and details.</p>
          </div>
          <div className="work-grid">
            {projects.map((project) => (
              <Link className="work-card" key={project.slug} href={`/projects/${project.slug}`}>
                <ProjectMedia project={project} />
                <div className="work-info">
                  <h3>{project.title}</h3>
                  <ul className="tags">
                    {project.award && <li className="tag-won">{project.award}</li>}
                    <li>{project.category}</li>
                  </ul>
                </div>
                <p className="work-summary">{project.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="section experience" id="experience" aria-labelledby="experience-title">
          <Eyebrow>Experience</Eyebrow>
          <h2 id="experience-title" className="section-title">Where I&apos;ve <span className="dim">worked</span></h2>
          <div className="exp-table">
            {experience.map((job) => (
              <article key={job.company}>
                <div className="exp-row">
                  <h3>{job.role}</h3>
                  <p className="exp-company">{job.company}<span>{job.place}</span></p>
                  <p className="exp-period">{job.period}</p>
                </div>
                <ul>{job.points.map((point, i) => <li key={i}>{point}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section className="section awards" id="awards" aria-labelledby="awards-title">
          <div className="awards-intro">
            <Eyebrow>Recognition</Eyebrow>
            <h2 id="awards-title" className="section-title">2× First place</h2>
            <p>Won the SomNOG Software Development Track in 2024 and 2025 with digital-government systems I led. I also take part in local conferences and hackathons.</p>
          </div>
          <ul className="awards-grid">
            {awards.map((a) => {
              const body = <><span className="award-year">{a.year}</span><strong>{a.event}</strong><span className="award-detail">{a.detail}</span><span className={a.href ? "award-result won" : "award-result"}>{a.result}</span></>;
              return <li key={a.event + a.year}>{a.href ? <Link href={a.href}>{body}</Link> : <div>{body}</div>}</li>;
            })}
            <li><a className="award-cv" href={links.cv} download><span>Full history in my résumé</span><ArrowUpRight size={18} aria-hidden="true" /></a></li>
          </ul>
        </section>

        {/* Contact */}
        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="cta">
            <h2 id="contact-title">Let&apos;s work together</h2>
            <p>I&apos;m open to Software Engineering, Backend, Full-Stack, and digital systems opportunities. Email is the fastest way to reach me.</p>
            <a className="btn-dark" href={links.email}>Email me <ArrowRight size={16} aria-hidden="true" /></a>
            <ul className="cta-links">
              <li><a href={links.email}>{links.emailText}</a></li>
              <li><a href={links.phone}>{links.phoneText}</a></li>
              <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
