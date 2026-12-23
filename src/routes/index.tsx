import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  Code2,
  Copy,
  Github,
  Globe2,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  Sparkles,
  Terminal,
  Youtube,
  Zap,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import artwork from "@/assets/kaalix-night-city.asset.json";

// Replace the clearly marked placeholders here with your own details.
const profile = {
  name: "KAALIX",
  tagline: "Developer • Creator • Digital Explorer",
  email: "hello@example.com",
  handle: "@your_handle",
  bio: "I'm a developer driven by curiosity and a love for turning ideas into things that work. From a helpful Telegram bot to a clean web experience, I enjoy connecting the dots between code, creativity, and everyday life.",
};
const sections = ["Home", "About", "Skills", "Projects", "Socials", "Contact"];
const skillGroups = [
  {
    title: "Languages & frontend",
    icon: Code2,
    label: "01 / THE INTERFACE",
    skills: ["Python", "JavaScript", "TypeScript", "React", "HTML/CSS"],
  },
  {
    title: "Backend & automation",
    icon: Braces,
    label: "02 / THE ENGINE",
    skills: ["Flask", "FastAPI", "Telegram Bots"],
  },
  {
    title: "Tools & infrastructure",
    icon: Terminal,
    label: "03 / THE FOUNDATION",
    skills: ["Linux", "Docker", "Cloudflare", "Git/GitHub"],
  },
];
const projects = [
  {
    name: "Telegram Bot",
    category: "AUTOMATION",
    icon: Bot,
    style: "bot",
    description:
      "A little automation, a lot of possibilities. A sample bot concept for commands, helpful replies, and everyday workflows.",
    skills: ["Python", "Telegram API"],
    detail:
      "A sample concept for a Telegram assistant with command handling, organized replies, and task automation. Replace this description with the features and implementation of your own bot.",
  },
  {
    name: "Developer Tools",
    category: "DEVELOPER EXPERIENCE",
    icon: Terminal,
    style: "tools",
    description:
      "Less friction. More creating. A sample collection of utilities designed to make a developer’s day a little easier.",
    skills: ["TypeScript", "React"],
    detail:
      "A sample concept for a collection of developer utilities, such as text formatting and code helpers. This card illustrates how your own tools could be presented; no live tool or repository is connected.",
  },
  {
    name: "API Platform",
    category: "BACKEND",
    icon: Layers3,
    style: "api",
    description:
      "Simple on the outside, thoughtful underneath. A sample API platform concept with a clean, developer-first approach.",
    skills: ["FastAPI", "Docker"],
    detail:
      "A sample concept for a documented API platform with structured endpoints and container-based deployment. Replace this with your real API, documentation, and repository when available.",
  },
];
const socials = [
  { name: "GitHub", icon: Github, text: "Code & experiments" },
  { name: "Telegram", icon: Send, text: "A direct connection" },
  { name: "YouTube", icon: Youtube, text: "Ideas in motion" },
  { name: "Instagram", icon: Instagram, text: "Beyond the terminal" },
  { name: "Discord", icon: MessageCircle, text: "Conversations & community" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KAALIX — Developer • Creator • Digital Explorer" },
      {
        name: "description",
        content:
          "Explore the digital world of KAALIX: development, creative experiments, Python, web experiences, and automation.",
      },
      { property: "og:title", content: "KAALIX — Code meets creativity" },
      {
        property: "og:description",
        content:
          "An anime-inspired developer portfolio. Discover skills, sample projects, and ways to connect.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function SectionHeading({
  number,
  eyebrow,
  title,
  text,
}: {
  number: string;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span> {eyebrow}
        </p>
        <h2>
          {title}
          <span className="heading-dot">.</span>
        </h2>
      </div>
      <p className="section-description">{text}</p>
    </div>
  );
}

function Portfolio() {
  const mobileTarget = useRef<string | null>(null);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    setHydrated(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    reveals.forEach((el) => {
      if (!reduceMotion) {
        el.classList.add("will-reveal");
        revealObserver.observe(el);
      }
    });
    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
        }),
      { rootMargin: "-15% 0px -65% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => sectionObserver.observe(el));
    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText(profile.handle);
      setCopyStatus("Copied placeholder handle");
    } catch {
      setCopyStatus("Copy unavailable. Select and copy the handle below.");
    }
  }

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" aria-label="KAALIX home">
            <span className="brand-mark">
              K<span>›</span>
            </span>
            KAALIX<span className="brand-dot">.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section.toLowerCase()}`}
                className={active === section ? "active" : ""}
                aria-current={active === section ? "location" : undefined}
              >
                {section}
              </a>
            ))}
          </nav>
          <a href="#contact" className="nav-connect">
            Let’s talk <ArrowUpRight size={15} />
          </a>
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <button className="mobile-toggle" aria-label="Open navigation" disabled={!hydrated}>
                <Menu size={23} />
              </button>
            </DialogTrigger>
            <DialogContent
              className="mobile-dialog"
              onCloseAutoFocus={(event) => {
                const targetId = mobileTarget.current;
                if (targetId) {
                  event.preventDefault();
                  const target = document.getElementById(targetId);
                  target?.focus({ preventScroll: true });
                  target?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                      ? "instant"
                      : "smooth",
                  });
                  mobileTarget.current = null;
                }
              }}
            >
              <DialogTitle>Explore KAALIX</DialogTitle>
              <DialogDescription>Find your way around my digital world.</DialogDescription>
              <nav aria-label="Mobile navigation">
                {sections.map((section) => (
                  <a
                    key={section}
                    href={`#${section.toLowerCase()}`}
                    onClick={() => {
                      mobileTarget.current = section.toLowerCase();
                      setMenuOpen(false);
                    }}
                  >
                    {section}
                    <ArrowUpRight size={18} />
                  </a>
                ))}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </header>
      <main id="main">
        <section tabIndex={-1} id="home" className="hero">
          <img
            className="hero-art"
            src={artwork.url}
            alt="Original anime-inspired violet cityscape beneath a glowing moon, with a traveler overlooking the skyline"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-content">
              <div className="availability">
                <span /> Open to new possibilities
              </div>
              <div className="hero-identity">
                <div className="avatar" role="img" aria-label="Editable avatar placeholder: K">
                  K<span>✦</span>
                </div>
                <div>
                  <p className="eyebrow">WELCOME TO MY DIGITAL WORLD</p>
                  <p className="identity-note">A little code. A little creativity.</p>
                </div>
              </div>
              <h1>
                I’m <span>{profile.name}</span>
                <span className="hero-period">.</span>
              </h1>
              <p className="tagline">{profile.tagline}</p>
              <p className="hero-intro">
                Turning curiosity into code and ideas into experiences.
                <br className="desktop-break" /> Exploring what’s possible, one project at a time.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="button button-primary">
                  Explore Projects <ArrowUpRight size={17} />
                </a>
                <a href="#contact" className="button button-secondary">
                  <Mail size={17} /> Contact Me
                </a>
              </div>
              <div className="hero-footnote">
                <span>
                  <MapPin size={14} /> Based in India
                </span>
                <span className="note-divider" />
                <span>
                  <Code2 size={15} /> Built with curiosity
                </span>
              </div>
            </div>
            <div className="scene-caption" aria-hidden="true">
              <span className="crosshair">+</span>
              <span>
                夜の探索者
                <br />
                <small>EXPLORER OF THE NIGHT</small>
              </span>
              <span className="scene-line" />
            </div>
          </div>
          <div className="hero-bottom container">
            <a href="#about">
              <span className="scroll-icon">
                <ArrowDown size={15} />
              </span>{" "}
              SCROLL TO EXPLORE
            </a>
            <span className="hero-coordinate">
              CODE. CREATE. EXPLORE. <span>✦</span>
            </span>
          </div>
        </section>
        <div className="tech-ribbon" aria-label="Creative interests">
          <div className="container">
            <span>
              <Code2 size={16} /> DEVELOPER AT HEART
            </span>
            <i>✦</i>
            <span>
              <Sparkles size={16} /> CREATOR BY CURIOSITY
            </span>
            <i>✦</i>
            <span>
              <Globe2 size={16} /> ALWAYS EXPLORING
            </span>
            <i>✦</i>
            <span className="ribbon-last">
              <Terminal size={16} /> IDEAS INTO REALITY
            </span>
          </div>
        </div>
        <div className="container sections-wrap">
          <section tabIndex={-1} id="about" className="content-section reveal">
            <SectionHeading
              number="01"
              eyebrow="BEHIND THE SCREEN"
              title="More than just code"
              text="A curious mind. An open terminal. Endless possibilities."
            />
            <div className="about-grid">
              <div className="panel about-bio">
                <div className="panel-label">
                  <span className="tiny-square" /> A LITTLE ABOUT ME
                </div>
                <h3>
                  Hey, I’m KAALIX <span className="wave">✌</span>
                </h3>
                <p>{profile.bio}</p>
                <p>
                  Inspired by the worlds of anime. Grounded in the world of technology. Always
                  learning, always building.
                </p>
                <div className="bio-signoff">
                  <span>&lt; / &gt;</span> Create something worth exploring.
                </div>
              </div>
              <div className="panel profile-facts">
                <div className="panel-label">
                  <span className="tiny-square" /> QUICK LOOK
                </div>
                <div className="fact-row">
                  <MapPin />
                  <div>
                    <span>LOCATION</span>
                    <strong>
                      India{" "}
                      <span className="india-flag" aria-label="Indian flag">
                        🇮🇳
                      </span>
                    </strong>
                  </div>
                  <span className="fact-end">IN</span>
                </div>
                <div className="fact-row">
                  <Zap />
                  <div>
                    <span>INTERESTS</span>
                    <div className="interest-chips">
                      {["Web Development", "Python", "Telegram Bots", "Linux & Cloud"].map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="fact-footer">
                  <span className="status-dot" /> Learning never goes offline.
                </div>
              </div>
            </div>
          </section>
          <section tabIndex={-1} id="skills" className="content-section reveal">
            <SectionHeading
              number="02"
              eyebrow="MY TOOLKIT"
              title="Tools of the trade"
              text="The languages, frameworks, and tools I like to build with."
            />
            <div className="skill-grid">
              {skillGroups.map((group) => (
                <div className="panel skill-card" key={group.title}>
                  <div className="skill-card-top">
                    <span className="icon-box">
                      <group.icon size={21} />
                    </span>
                    <span className="micro-label">{group.label}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-chips">
                    {group.skills.map((skill) => (
                      <span key={skill}>
                        <span className="chip-dot" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section tabIndex={-1} id="projects" className="content-section reveal">
            <SectionHeading
              number="03"
              eyebrow="BUILT FROM CURIOSITY"
              title="Ideas in action"
              text="A few sample concepts. A glimpse of what’s possible."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="panel project-card" key={project.name}>
                  <div className={`project-visual ${project.style}`}>
                    <div className="visual-grid" />
                    <span className="sample-badge">SAMPLE / DEMO</span>
                    <div className="project-symbol">
                      <project.icon size={42} strokeWidth={1.3} />
                    </div>
                    <span className="visual-code">
                      {index === 0
                        ? 'bot.command("/hello")'
                        : index === 1
                          ? "> make something useful_"
                          : '{ "possibilities": "endless" }'}
                    </span>
                    <span className="visual-number">0{index + 1}</span>
                  </div>
                  <div className="project-content">
                    <p className="micro-label">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <button className="project-link">
                          Explore concept <ArrowUpRight size={16} />
                        </button>
                      </DialogTrigger>
                      <DialogContent className="project-dialog">
                        <span className="eyebrow">SAMPLE / DEMO PROJECT</span>
                        <DialogTitle>{project.name}</DialogTitle>
                        <DialogDescription>{project.detail}</DialogDescription>
                        <div className="project-tags">
                          {project.skills.map((skill) => (
                            <span key={skill}>{skill}</span>
                          ))}
                        </div>
                        <div className="placeholder-link-row">
                          <button disabled>
                            <Github size={16} /> Repository not added
                          </button>
                          <button disabled>
                            <ArrowUpRight size={16} /> Demo not added
                          </button>
                        </div>
                        <p className="placeholder-note">
                          Placeholder links — add your real project URLs to connect these buttons.
                        </p>
                      </DialogContent>
                    </Dialog>
                  </div>
                </article>
              ))}
            </div>
            <p className="samples-note">
              <Braces size={14} /> These are sample projects, not completed work. Real stories
              coming with your details.
            </p>
          </section>
          <section tabIndex={-1} id="socials" className="content-section reveal">
            <SectionHeading
              number="04"
              eyebrow="ELSEWHERE ON THE INTERNET"
              title="Let’s stay connected"
              text="Find the code, follow the journey, or just say hello."
            />
            <div className="social-grid">
              {socials.map((social) => (
                <div className="panel social-card" key={social.name}>
                  <social.icon size={23} />
                  <ArrowUpRight className="social-arrow" size={16} />
                  <h3>{social.name}</h3>
                  <p>{social.text}</p>
                  <span className="social-placeholder">LINK PLACEHOLDER</span>
                </div>
              ))}
            </div>
            <p className="placeholder-note">
              Social links aren’t connected yet. Replace the placeholders with your profiles.
            </p>
          </section>
          <section tabIndex={-1} id="contact" className="contact-section reveal">
            <div className="contact-orbit" aria-hidden="true" />
            <div className="contact-content">
              <p className="eyebrow">
                <span>05</span> THE NEXT CHAPTER
              </p>
              <h2>
                Good things start
                <br />
                with a <span>hello.</span>
              </h2>
              <p>
                Have an idea, a question, or a shared curiosity?
                <br />
                Let’s turn a conversation into something interesting.
              </p>
              <a
                className="button button-primary"
                href={`mailto:${profile.email}?subject=Hello%20KAALIX`}
              >
                Say hello <ArrowUpRight size={18} />
              </a>
              <span className="email-note">{profile.email} · placeholder email, not monitored</span>
              <div className="contact-handle">
                <span>{profile.handle}</span>
                <span className="handle-label">PLACEHOLDER</span>
                <button
                  onClick={copyHandle}
                  disabled={!hydrated}
                  aria-label="Copy placeholder contact handle"
                >
                  {copyStatus === "Copied placeholder handle" ? (
                    <Check size={16} />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
              <p className="copy-status" role="status" data-testid="copy-status">
                {copyStatus}
              </p>
            </div>
            <span className="contact-corner">LET’S BUILD WHAT’S NEXT ↗</span>
          </section>
        </div>
      </main>
      <footer className="site-footer container">
        <div>
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">
              K<span>›</span>
            </span>
            KAALIX<span className="brand-dot">.</span>
          </a>
          <p>A small corner of the internet. A world of possibilities.</p>
        </div>
        <div className="footer-right">
          <a href="#home">
            Back to top <ArrowUp size={15} />
          </a>
          <span>© {new Date().getFullYear()} KAALIX. Crafted with curiosity.</span>
        </div>
      </footer>
    </div>
  );
}