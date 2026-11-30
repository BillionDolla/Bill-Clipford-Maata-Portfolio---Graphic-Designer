"use client";

import Image from "next/image";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Menu,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  categories,
  capabilityAreas,
  portfolioProjects,
  processSteps,
  skillGroups,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const emailAddress = "maatabillclipford@gmail.com";
const phoneNumber = "+639539440223";
const phoneNumberDisplay = "+63 9539440223";
const linkedinUrl =
  "https://www.linkedin.com/in/bill-clipford-maata-867a48452";
const githubUrl = "https://github.com/BillionDolla";

function ArtworkImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        onLoad={() => setLoaded(true)}
      />
      <span className="image-sheen" data-loaded={loaded} aria-hidden="true" />
    </>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      layout
      initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, delay: index * 0.035 }}
    >
      <button
        className="project-preview"
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View ${project.title} case study`}
      >
        <span className="project-image-frame" data-aspect={project.aspect}>
          <ArtworkImage
            src={project.image}
            alt={project.alt}
            sizes="(max-width: 680px) 100vw, (max-width: 1100px) 48vw, 600px"
            className={
              project.imageFit === "contain" ? "project-image-contain" : undefined
            }
          />
          <span className="project-open" aria-hidden="true">
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </span>
        </span>
        <span className="project-meta">
          <span>
            <h3>{project.title}</h3>
            {project.subtitle && <p>{project.subtitle}</p>}
          </span>
          <span className="project-category">{project.category}</span>
        </span>
      </button>
    </motion.article>
  );
}

function CaseStudyDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="dialog-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        className="case-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.22 }}
      >
        <button
          className="dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close case study"
        >
          <X size={19} strokeWidth={1.6} />
        </button>
        {project.gallery?.length ? (
          <div className="dialog-artwork dialog-artwork-gallery">
            {project.gallery.map((artwork) => (
              <figure className="dialog-artwork-item" key={artwork.image}>
                <div
                  className="dialog-artwork-image"
                  data-aspect={artwork.aspect}
                >
                  <ArtworkImage
                    src={artwork.image}
                    alt={artwork.alt}
                    sizes="(max-width: 680px) 90vw, 48vw"
                  />
                </div>
                <figcaption>{artwork.caption}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="dialog-artwork">
            <ArtworkImage
              src={project.image}
              alt={project.alt}
              sizes="(max-width: 680px) 100vw, 990px"
            />
          </div>
        )}
        <div className="dialog-content">
          <div className="dialog-heading">
            <div>
              <span className="eyebrow">{project.label}</span>
              <h2 id="case-study-title">{project.title}</h2>
              {project.subtitle && <p>{project.subtitle}</p>}
              {project.discipline && (
                <p className="project-discipline">{project.discipline}</p>
              )}
            </div>
            <span className="project-category">{project.category}</span>
          </div>
          {!project.imageOnly && (
            <>
              <p className="dialog-description">{project.overview}</p>
              <div className="case-detail-grid">
                <div className="case-detail">
                  <h3>Design challenge</h3>
                  <p>{project.challenge}</p>
                </div>
                <div className="case-detail">
                  <h3>Objectives</h3>
                  <ul>
                    {project.objectives.map((objective) => (
                      <li key={objective}>{objective}</li>
                    ))}
                  </ul>
                </div>
                <div className="case-detail">
                  <h3>Creative direction</h3>
                  <p>{project.direction}</p>
                </div>
                <div className="case-detail">
                  <h3>Design execution</h3>
                  <div className="case-detail-copy">
                    {project.execution
                      .split(/\n{2,}/)
                      .map((paragraph, index) => (
                        <p key={`${project.id}-execution-${index}`}>
                          {paragraph}
                        </p>
                      ))}
                  </div>
                </div>
                <div className="case-detail">
                  <h3>Final presentation</h3>
                  <p>{project.presentation}</p>
                </div>
                <div className="case-detail">
                  <h3>Project context</h3>
                  <p>
                    {project.label}. Project context is presented as described;
                    no additional client, launch, or endorsement claims are
                    implied.
                  </p>
                </div>
                {project.category === "Print Design" && (
                  <div className="print-specs">
                    <strong>
                      Print production — specifications not verified
                    </strong>
                    <p>
                      This is concept artwork, not a printer-ready file.
                      Dimensions, bleed, safe margins, color mode, resolution,
                      and PDF export settings should be confirmed with the
                      chosen print provider before production.
                    </p>
                  </div>
                )}
              </div>
              <div className="dialog-tools">
                <strong>Tools used</strong>
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </>
          )}
          {project.gallery?.length ? (
            <div className="dialog-image-links">
              {project.gallery.map((artwork) => (
                <a
                  className="dialog-image-link"
                  href={artwork.image}
                  target="_blank"
                  rel="noreferrer"
                  key={artwork.image}
                >
                  View {artwork.caption.split(" — ")[1]} at full size{" "}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          ) : (
            <a
              className="dialog-image-link"
              href={project.image}
              target="_blank"
              rel="noreferrer"
            >
              View artwork at full size <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </motion.section>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyrightYear, setCopyrightYear] = useState<number | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [featuredPaused, setFeaturedPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const closeDialog = () => setSelectedProject(null);
  const featuredProject = portfolioProjects[featuredIndex];

  const filteredProjects =
    activeCategory === "All Projects"
      ? portfolioProjects
      : portfolioProjects.filter(
          (project) => project.category === activeCategory,
        );

  useEffect(() => {
    const timer = window.setTimeout(
      () => setCopyrightYear(new Date().getFullYear()),
      0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (featuredPaused || reduceMotion || portfolioProjects.length < 2) return;

    const timer = window.setInterval(() => {
      setFeaturedIndex((index) => (index + 1) % portfolioProjects.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [featuredPaused, reduceMotion]);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header">
        <div className="site-shell header-inner">
          <a className="brand-lockup" href="#home" aria-label="Bill Maata home">
            <span className="brand-mark" aria-hidden="true">
              BM
            </span>
            <span className="brand-name">
              Bill Clipford Maata
              <small>Graphic Designer &amp; Digital Creative</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={19} strokeWidth={1.6} />
            ) : (
              <Menu size={19} strokeWidth={1.6} />
            )}
          </button>
        </div>
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
          data-open={menuOpen}
          hidden={!menuOpen}
        >
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="site-shell hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Independent creative · Tubigon, Philippines
            </span>
            <h1>
              <span>Bill</span>
              <span>Clipford</span>
              <span className="hero-last-name">Maata.</span>
            </h1>
            <p className="hero-role">Graphic Designer &amp; Digital Creative</p>
            <p className="hero-description">
              I create thoughtful visual designs that combine creativity,
              clarity, and purposeful communication across digital and print
              platforms.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">
                Explore my work <ArrowDownRight size={16} strokeWidth={1.5} />
              </a>
              <a className="button-secondary" href="#contact">
                Contact me <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
            </div>
            <div className="hero-footnote">
              <MapPin size={14} strokeWidth={1.5} />
              Tubigon, Bohol, Philippines
            </div>
          </div>
          <div
            className="hero-art"
            role="region"
            aria-label="Featured portfolio projects"
            aria-roledescription="carousel"
          >
            <div
              className="hero-art-main"
              role="group"
              aria-roledescription="slide"
              aria-label={`${featuredIndex + 1} of ${portfolioProjects.length}: ${featuredProject.title}`}
            >
              <ArtworkImage
                key={featuredProject.id}
                src={featuredProject.image}
                alt={featuredProject.alt}
                sizes="(max-width: 680px) 90vw, (max-width: 900px) 42vw, 540px"
                priority={featuredIndex === 0}
                className={
                  featuredProject.imageFit === "contain"
                    ? "project-image-contain"
                    : undefined
                }
              />
            </div>
            <div className="hero-stamp" aria-hidden="true">
              <span>Featured</span>
              <strong>Project</strong>
              <span>{featuredProject.title}</span>
            </div>
            <div className="hero-image-caption">
              <span>{featuredProject.title}</span>
              <span>
                {String(featuredIndex + 1).padStart(2, "0")} /{" "}
                {String(portfolioProjects.length).padStart(2, "0")}
              </span>
            </div>
            <div className="hero-carousel-controls">
              <span>{featuredProject.category}</span>
              <div className="hero-carousel-buttons">
                <button
                  type="button"
                  aria-label="Show previous featured project"
                  onClick={() =>
                    setFeaturedIndex(
                      (index) =>
                        (index - 1 + portfolioProjects.length) %
                        portfolioProjects.length,
                    )
                  }
                >
                  <ChevronLeft size={16} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  aria-label={
                    reduceMotion
                      ? "Automatic featured projects are disabled by your motion preference"
                      : featuredPaused
                      ? "Resume automatic featured projects"
                      : "Pause automatic featured projects"
                  }
                  disabled={Boolean(reduceMotion)}
                  onClick={() => setFeaturedPaused((paused) => !paused)}
                >
                  {featuredPaused || reduceMotion ? (
                    <Play size={14} strokeWidth={1.6} />
                  ) : (
                    <Pause size={14} strokeWidth={1.6} />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Show next featured project"
                  onClick={() =>
                    setFeaturedIndex(
                      (index) => (index + 1) % portfolioProjects.length,
                    )
                  }
                >
                  <ChevronRight size={16} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="intro-strip">
          <div className="site-shell intro-strip-inner">
            <p>Thoughtful design, made to mean something.</p>
            <span>Visual clarity · Curious craft · Intentional details</span>
          </div>
        </div>

        <section className="site-shell section" id="work">
          <aside className="work-recovery-note" aria-label="A note about this portfolio">
            <span className="work-recovery-label">A note on this collection</span>
            <p>
              The computer where I created and stored most of my work was lost
              in a typhoon in 2025. As I head into 2026, these are a few pieces
              I was able to recover.
            </p>
          </aside>
          <div className="section-heading">
            <div>
              <span className="section-index">01 — Selected work</span>
              <h2>Ideas, made visible.</h2>
            </div>
            <p>
              A growing collection of visual explorations across identity,
              print, campaigns, and digital. Select a piece to see its
              concept-led case study.
            </p>
          </div>

          <div className="filter-list" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                className="filter-button"
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"} in{" "}
            {activeCategory}.
          </p>

          <motion.div className="project-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="concept-note">
            <Sparkles size={14} strokeWidth={1.5} />
            <span>
              Project context is described individually. Brand names and marks
              shown in artwork do not imply endorsement.
            </span>
          </div>
        </section>

        <section className="capabilities" aria-labelledby="capabilities-title">
          <div className="site-shell capabilities-inner">
            <div className="capabilities-heading">
              <span className="section-index">Areas of practice</span>
              <h2 id="capabilities-title">One idea. Many ways to see it.</h2>
              <p>
                Design directions and formats I am interested in exploring
                across print and screen.
              </p>
            </div>
            <div className="capability-list">
              {capabilityAreas.map((area, index) => (
                <div className="capability-item" key={area}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{area}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="site-shell section" id="about">
          <div className="about-grid">
            <div>
              <span className="section-index">02 — A little about me</span>
              <h2 className="about-title">
                A thoughtful eye,
                <br />
                a curious mind.
              </h2>
              <div className="about-copy">
                <p>
                  I am a graphic designer and digital creative with a
                  background in Information Technology. I enjoy transforming
                  ideas into clear, engaging, and visually consistent designs.
                </p>
                <p>
                  My interests include digital graphics, print materials,
                  branding, and creative visual communication. I value
                  attention to detail, consistency, and purposeful design.
                </p>
              </div>
              <div className="education-card">
                <span className="education-label">Education</span>
                <p className="education-degree">
                  Bachelor of Science in Information Technology
                </p>
                <div className="education-detail">
                  <span>2023–2026</span>
                  <span>Graduate</span>
                </div>
              </div>
            </div>
            <div className="about-aside">
              <div className="about-art">
                <ArtworkImage
                  src="/images/print/haveno-property-flyer-presentation.jpg"
                  alt="Haveno real-estate flyer presentation with a blue city skyline and example property information"
                  sizes="(max-width: 680px) 90vw, (max-width: 900px) 36vw, 430px"
                />
              </div>
              <div className="location-note">
                <MapPin size={14} strokeWidth={1.5} />
                Tubigon, Bohol, Philippines
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="site-shell section">
            <div className="section-heading">
              <div>
                <span className="section-index">03 — Tools &amp; skills</span>
                <h2>Tools for the idea.</h2>
              </div>
              <p>
                A practical mix of visual design and web technologies. Skill
                levels are intentionally not rated; add self-assessed
                proficiency when ready.
              </p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <span className="skill-chip" key={skill.name}>
                        {skill.name}
                        {skill.level ? ` · ${skill.level}` : ""}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="skills-note">
              Skill names and optional proficiency labels are editable in the
              portfolio data.
            </p>
          </div>
        </section>

        <section className="site-shell section" aria-labelledby="process-title">
          <div className="section-heading">
            <div>
              <span className="section-index">04 — How I work</span>
              <h2 id="process-title">A considered process.</h2>
            </div>
            <p>
              A clear, collaborative path from an early idea to a thoughtful
              final handoff.
            </p>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div className="process-step" key={step.title}>
                <span className="process-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="site-shell contact-inner">
            <div>
              <span className="eyebrow">05 — Contact</span>
              <h2 className="contact-title">
                Have a project in mind?
                <br />
                <em>Let&apos;s create something meaningful.</em>
              </h2>
              <p className="contact-copy">
                For a design opportunity, a collaboration, or just to say hello,
                I would be glad to hear from you.
              </p>
              <p className="contact-location">
                <MapPin size={14} strokeWidth={1.5} />
                Bill Clipford Maata · Tubigon, Bohol, Philippines
              </p>
              <div className="contact-socials">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Bill Clipford Maata on LinkedIn (opens in a new tab)"
                >
                  LinkedIn{" "}
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit BillionDolla on GitHub (opens in a new tab)"
                >
                  GitHub{" "}
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
            <div className="contact-action">
              <a className="contact-mail" href={`mailto:${emailAddress}`}>
                {emailAddress} <ArrowRight size={17} strokeWidth={1.5} />
              </a>
              <a
                className="contact-phone"
                href={`tel:${phoneNumber}`}
                aria-label={`Call or text ${phoneNumberDisplay}`}
              >
                {phoneNumberDisplay}
              </a>
              <p className="placeholder-note">
                Available for project enquiries by email or phone.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-inner">
          <div className="footer-person">
            <strong>Bill Clipford Maata</strong>
            <span>Graphic Designer &amp; Digital Creative · Tubigon, Bohol</span>
          </div>
          <div className="footer-links">
            <a href={linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={`mailto:${emailAddress}`}>Email</a>
          </div>
          <p className="footer-copyright">
            © {copyrightYear ?? ""} Bill Clipford Maata
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyDialog
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeDialog}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
