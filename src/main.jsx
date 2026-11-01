import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Youtube,
  Mail,
  Menu,
  X,
  Code2,
  GraduationCap,
  Video,
  Sparkles,
  ExternalLink,
  Layers3,
  Lightbulb,
  HeartHandshake,
  Globe2,
  MonitorPlay,
  ChevronRight,
} from "lucide-react";
import "./styles.css";

const links = {
  github: "https://github.com/AimanVoid",
  linkedin: "https://www.linkedin.com/in/aiman-maroof-261611364",
  youtube: "https://www.youtube.com/@Aiman.sITZone.005",
  portfolio: "https://aiman-maroof.vercel.app/",
  email: "mailto:aiman.maroofofficial@gmail.com",
};

const projects = [
  {
    number: "01",
    name: "Whispr",
    type: "Full-stack · Communication",
    description:
      "An anonymous messaging application built around a simple idea: make it easy for people to receive messages without putting identity at the centre.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    note: "MERN application",
    image: "/images/whispr.webp",
    link: "https://github.com/AimanVoid/Whispr",
  },
  {
    number: "02",
    name: "HappyBites",
    type: "Full-stack · E-commerce",
    description:
      "An e-commerce concept for human and pet food, bringing product discovery, cart experiences and a practical ordering flow together.",
    stack: ["React", "Vite", "Tailwind CSS", "Express", "MongoDB"],
    note: "E-commerce application",
    image: "/images/happyBites.webp",
    link: "https://github.com/AimanVoid/HappyBites-01",
  },
  {
    number: "03",
    name: "Divine Sweets & Bakers",
    type: "Frontend · Business website",
    description:
      "A bakery website concept with product browsing, cart and wishlist interactions, and a WhatsApp-based ordering experience.",
    stack: ["React", "JavaScript", "CSS", "WhatsApp flow"],
    note: "Business website concept",
    image: "/images/divineSweets.webp",
    link: "https://github.com/AimanVoid/Divine.git",
  },
  {
    number: "04",
    name: "Video Streaming App",
    type: "Full-stack · Media",
    description:
      "A video-focused application exploring the experience of presenting and consuming video content through a web interface.",
    stack: ["Web development", "Frontend"],
    note: "Video streaming application",
    image: "/images/vcapp.webp",
    link: "https://github.com/AimanVoid/vc-app",
  },
];

const skills = [
  {
    title: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "Middleware"],
  },
  {
    title: "Database & tools",
    items: ["MongoDB", "MongoDB Atlas", "Git", "GitHub", "Vercel"],
  },
  {
    title: "Working strengths",
    items: [
      "Technical teaching",
      "Explaining concepts",
      "Problem solving",
      "Communication",
      "Content creation",
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Connect", "#contact"],
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">
            A<span>.</span>
          </span>
          <span>AIMAN MAROOF</span>
        </a>
        <button
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> OPEN TO THE RIGHT OPPORTUNITIES
            </div>
            <h1>
              Building with code.
              <br />
              <span className="gradient-text">Growing through</span>
              <br />
              what I share.
            </h1>
            <p className="hero-lede">
              I'm Aiman Maroof — a Full-Stack Developer and Tech Educator who
              enjoys turning ideas into useful digital experiences and making
              technology easier for others to understand.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href="#contact">
                Get in touch <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-socials">
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
              <a
                href={links.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <Youtube />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-orbit orbit-a" />
            <div className="photo-orbit orbit-b" />
            <div className="photo-card">
              <img src="/images/aiman-maroof.jpeg" alt="Aiman Maroof" />
              <div className="photo-caption">
                <span>THE PERSON BEHIND THE WORK</span>
                <strong>Aiman Maroof</strong>
              </div>
            </div>
            <div className="floating-card float-code">
              <Code2 size={17} />
              <span>Build</span>
              <b>with purpose</b>
            </div>
            <div className="floating-card float-teach">
              <GraduationCap size={19} />
              <span>Teach</span>
              <b>what you learn</b>
            </div>
            <div className="visual-index">01 — DEVELOPER / EDUCATOR</div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>BUILDING WEB PROJECTS</span>
            <i>✳</i>
            <span>TEACHING WEB DEVELOPMENT</span>
            <i>✳</i>
            <span>EXPLORING AI</span>
            <i>✳</i>
            <span>ALWAYS LEARNING</span>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <div>
              <h2>
                More than the
                <br />
                <span className="gradient-text">lines of code.</span>
              </h2>
            </div>
            <div className="about-content">
              <p className="large-copy">
                I'm an undergraduate BS Computer Science student at the
                University of Karachi (4th semester), developer and educator
                interested in how technology can solve problems, create
                opportunities and bring people together.
              </p>
              <p>
                My work sits at the intersection of building and explaining. I
                develop web applications across the frontend and backend, teach
                web development, and create educational content through{" "}
                <strong>Aiman's IT Zone</strong>.
              </p>
              <p>
                I value curiosity, thoughtful execution and sharing what I
                learn. I don't want to just use technology — I want to
                understand it, build with it, and help more people find their
                way into it.
              </p>
              <div className="about-facts">
                <div>
                  <span>01</span>
                  <b>Build</b>
                  <small>From interface to backend logic</small>
                </div>
                <div>
                  <span>02</span>
                  <b>Teach</b>
                  <small>Make complex ideas approachable</small>
                </div>
                <div>
                  <span>03</span>
                  <b>Contribute</b>
                  <small>Create work with real-world value</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-kicker">02 / WHAT I DO</div>
          <div className="section-heading">
            <h2>
              Different roles.
              <br />
              <span className="gradient-text">One direction.</span>
            </h2>
            <p>
              I bring together technical practice, teaching and communication —
              each one makes the others stronger.
            </p>
          </div>
          <div className="role-grid">
            <article className="role-card">
              <div className="role-icon">
                <Code2 />
              </div>
              <span className="role-label">01 — DEVELOPMENT</span>
              <h3>Full-Stack Developer</h3>
              <p>
                I build responsive web experiences and full-stack applications,
                working with modern JavaScript tools, APIs, databases and
                deployment workflows.
              </p>
              <div className="role-tags">
                <span>Frontend</span>
                <span>Backend</span>
                <span>MERN</span>
              </div>
            </article>
            <article className="role-card featured-role">
              <div className="role-icon">
                <GraduationCap />
              </div>
              <span className="role-label">02 — EDUCATION</span>
              <h3>Web Development Trainer</h3>
              <p>
                I teach web development and help learners build a practical
                understanding of programming — from core concepts to creating
                things of their own.
              </p>
              <div className="role-tags">
                <span>Saylani IT</span>
                <span>Bahria College</span>
                <span>Mentoring</span>
              </div>
            </article>
            <article className="role-card">
              <div className="role-icon">
                <Video />
              </div>
              <span className="role-label">03 — CONTENT</span>
              <h3>Tech Educator & Creator</h3>
              <p>
                Through Aiman's IT Zone, I create beginner-friendly technology
                content and explain concepts for learners who need a clearer
                starting point.
              </p>
              <div className="role-tags">
                <span>YouTube</span>
                <span>Tutorials</span>
                <span>Community</span>
              </div>
            </article>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <span className="timeline-date">CURRENT</span>
                <h4>
                  Web Development Trainer · Bahria College (EAB-2), through
                  Saylani IT
                </h4>
                <p>
                  Currently teaching web development and helping students
                  develop practical foundations.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <span className="timeline-date">SEP 2025 — MAR 2026</span>
                <h4>Assistant Web Development Trainer · Saylani IT (SIT)</h4>
                <p>
                  Supported web development instruction and helped students
                  learn through practical technical guidance.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <span className="timeline-date">2025 — PRESENT</span>
                <h4>Founder & Tech Educator · Aiman's IT Zone</h4>
                <p>
                  Creating educational videos and sharing programming knowledge
                  with a growing learner community.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <span className="timeline-date">JUL — AUG 2025</span>
                <h4>Frontend Development Intern · Elevvo Pathways (Remote)</h4>
                <p>
                  Completed a remote frontend development internship focused on
                  practical frontend development experience.
                </p>
              </div>
            </div>
          </div>
          <p className="small-note">
            Experience descriptions reflect the information currently provided.
            Add exact dates, employment terms and verified audience figures
            before publishing if you want those displayed.
          </p>
        </section>

        <section className="youtube-band">
          <div className="section-wrap youtube-inner">
            <div className="youtube-icon">
              <Youtube size={31} />
            </div>
            <div>
              <span className="section-kicker">
                AIMAN'S IT ZONE / LEARN IN PUBLIC
              </span>
              <h2>
                Learning is better
                <br />
                when it's <span className="gradient-text">shared.</span>
              </h2>
              <p>
                I create approachable tech content for people learning to code —
                because access to clear explanations can make a real difference.
              </p>
              <a
                className="text-link"
                href={links.youtube}
                target="_blank"
                rel="noreferrer"
              >
                Visit the YouTube channel <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="youtube-side">
              <div className="yt-stat">
                100s<span>of learners reached through educational videos*</span>
              </div>
              <div className="yt-quote">“Learn it. Build it. Share it.”</div>
              <small>
                *Based on creator-provided estimate; not a live channel
                analytics figure.
              </small>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading">
            <h2>
              Ideas made
              <br />
              <span className="gradient-text">tangible.</span>
            </h2>
            <p>
              A selection of applications and web experiences I've worked on.
              Each project has been a chance to learn, experiment and improve.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <span className="project-type">{project.type}</span>
                </div>
                <div className="project-preview">
                  <div className="browser-bar">
                    <div className="browser-dots">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>

                    <span>{project.name}</span>
                  </div>

                  <img
                    src={project.image}
                    alt={`${project.name} website preview`}
                    loading="lazy"
                  />
                </div>
                <div className="project-body">
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.name} source`}
                      >
                        <ArrowUpRight />
                      </a>
                    ) : (
                      <span className="private-label">DETAILS TO ADD</span>
                    )}
                  </div>
                  <p>{project.description}</p>
                  <div className="stack-list">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-foot">
                    <span>{project.note}</span>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        View repository <ChevronRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="github-callout">
            <Github />
            <div>
              <b>More experiments, learning and code.</b>
              <span>Explore my repositories and follow what I'm building.</span>
            </div>
            <a href={links.github} target="_blank" rel="noreferrer">
              Explore GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-kicker">04 / MY TOOLKIT</div>
          <div className="section-heading">
            <h2>
              Tools I use.
              <br />
              <span className="gradient-text">Skills I grow.</span>
            </h2>
            <p>
              My current toolkit is centred on JavaScript and the MERN stack,
              alongside the communication and teaching skills I use every day.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="vision-section">
          <div className="section-wrap vision-inner">
            <div className="section-kicker">05 / WHERE I'M HEADING</div>
            <div className="vision-grid">
              <h2>
                Build things
                <br />
                that <span className="gradient-text">matter.</span>
              </h2>
              <div>
                <p className="large-copy">
                  I want to grow into an engineer who can take on meaningful
                  problems, collaborate with thoughtful people and contribute to
                  products that make a difference.
                </p>
                <p>
                  I'm especially interested in deepening my software engineering
                  foundations, exploring AI and data-driven technologies, and
                  continuing to make technical education more accessible. Long
                  term, I hope to build products that are useful beyond the
                  screen.
                </p>
                <div className="vision-values">
                  <span>
                    <Lightbulb /> Stay curious
                  </span>
                  <span>
                    <Globe2 /> Think beyond myself
                  </span>
                  <span>
                    <HeartHandshake /> Help others grow
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section-wrap section-block contact-section"
          id="contact"
        >
          <div className="section-kicker">06 / LET'S CONNECT</div>
          <div className="contact-grid">
            <div>
              <h2>
                Good work starts
                <br />
                with a <span className="gradient-text">conversation.</span>
              </h2>
              <p>
                I'm interested in opportunities where I can contribute, learn
                from others and build useful things. If you're hiring,
                collaborating, teaching or simply interested in connecting, I'd
                be glad to hear from you.
              </p>
              <a
                className="button button-primary"
                href="https://www.linkedin.com/in/aiman-maroof-261611364"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <ArrowUpRight size={17} />
              </a>
            </div>
            <a href="mailto:aiman.maroofofficial@gmail.com">
              <span>
                <Mail />
              </span>
              <div>
                <small>email:</small>
                <b> aiman.maroofofficial@gmail.com</b>
              </div>
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark">
              A<span>.</span>
            </span>
            <span>AIMAN MAROOF</span>
          </a>
          <span>
            Designed to reflect the work, the learning and what's next.
          </span>
          <span>© {new Date().getFullYear()} Aiman Maroof</span>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
