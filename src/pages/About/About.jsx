import { useEffect, useRef } from "react";
import "./About.css";

const features = [
  {
    icon: "shield",
    title: "Cybersecurity Excellence",
    description:
      "Explore cybersecurity fundamentals, vulnerabilities and defensive strategies.",
    accent: "cyan",
  },
  {
    icon: "flag",
    title: "CTF Competitions",
    description:
      "Solve Capture The Flag challenges and strengthen practical problem-solving skills.",
    accent: "purple",
  },
  {
    icon: "terminal",
    title: "Hands-on Workshops",
    description:
      "Learn through practical sessions, security tools and real-world scenarios.",
    accent: "cyan",
  },
  {
    icon: "users",
    title: "Community Learning",
    description:
      "Collaborate with fellow cybersecurity enthusiasts and share knowledge.",
    accent: "purple",
  },
  {
    icon: "trophy",
    title: "Competitions & Events",
    description:
      "Participate in cybersecurity competitions, challenges and technical events.",
    accent: "cyan",
  },
  {
    icon: "spark",
    title: "Research & Development",
    description:
      "Explore emerging security technologies, research and innovative solutions.",
    accent: "purple",
  },
];

const approachSteps = [
  {
    number: "01",
    title: "Learn",
    description: "Build strong cybersecurity fundamentals.",
  },
  {
    number: "02",
    title: "Experiment",
    description: "Apply concepts through practical exercises and challenges.",
  },
  {
    number: "03",
    title: "Collaborate",
    description: "Exchange knowledge and solve problems together.",
  },
  {
    number: "04",
    title: "Innovate",
    description: "Explore new ideas and contribute to security research.",
  },
];

function FeatureIcon({ name }) {
  const paths = {
    shield: (
      <>
        <path d="M12 3 19 6v5c0 4.5-2.9 8-7 10-4.1-2-7-5.5-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    flag: (
      <>
        <path d="M5 21V5" />
        <path d="M5 5c4-3 7 3 12 0v9c-5 3-8-3-12 0" />
        <path d="M9 8v3" />
      </>
    ),
    terminal: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m7 9 3 3-3 3" />
        <path d="M13 15h4" />
      </>
    ),
    users: (
      <>
        <path d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20" />
        <circle cx="10" cy="8" r="3.5" />
        <path d="M17 11a3.5 3.5 0 0 0 0-6.8M20 20v-1.5a4 4 0 0 0-3-3.9" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
        <path d="M7 7H4v2a4 4 0 0 0 4 4M17 7h3v2a4 4 0 0 1-4 4" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </>
    ),
  };

  return (
    <svg
      className="about-feature-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

function ShieldVisual() {
  return (
    <div className="about-visual-frame" aria-hidden="true">
      <div className="about-visual-grid" />
      <div className="about-visual-orbit about-visual-orbit--one" />
      <div className="about-visual-orbit about-visual-orbit--two" />
      <span className="about-visual-cross about-visual-cross--one" />
      <span className="about-visual-cross about-visual-cross--two" />
      <svg className="about-shield-art" viewBox="0 0 360 390" fill="none">
        <defs>
          <linearGradient id="about-shield-gradient" x1="76" y1="45" x2="278" y2="340">
            <stop stopColor="#00E5FF" />
            <stop offset=".58" stopColor="#087CA7" />
            <stop offset="1" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="about-core-gradient" x1="116" y1="110" x2="236" y2="276">
            <stop stopColor="#00E5FF" stopOpacity=".22" />
            <stop offset="1" stopColor="#A855F7" stopOpacity=".06" />
          </linearGradient>
          <filter id="about-shield-glow" x="0" y="0" width="360" height="390">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <path
          d="M180 31 293 76v83c0 83-47 146-113 190C114 305 67 242 67 159V76l113-45Z"
          fill="url(#about-core-gradient)"
          stroke="url(#about-shield-gradient)"
          strokeWidth="2"
          filter="url(#about-shield-glow)"
        />
        <path
          d="M180 61 267 96v63c0 66-36 116-87 152-51-36-87-86-87-152V96l87-35Z"
          stroke="url(#about-shield-gradient)"
          strokeOpacity=".56"
        />
        <path d="M180 90v43m0 125v41M102 142h42m72 0h42M120 210h38m44 0h38" stroke="#00E5FF" strokeOpacity=".5" />
        <path d="M180 133 224 155v40c0 34-18 60-44 80-26-20-44-46-44-80v-40l44-22Z" stroke="#00E5FF" strokeWidth="2" />
        <path d="m162 190 13 13 26-29" stroke="#EAF6FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="180" cy="89" r="4" fill="#00E5FF" />
        <circle cx="102" cy="142" r="4" fill="#00E5FF" />
        <circle cx="258" cy="142" r="4" fill="#A855F7" />
        <circle cx="120" cy="210" r="4" fill="#A855F7" />
        <circle cx="240" cy="210" r="4" fill="#00E5FF" />
        <circle cx="180" cy="299" r="4" fill="#A855F7" />
      </svg>
      <div className="about-visual-caption">
        <span className="about-status-dot" />
        <span>DEFENSE // ENABLED</span>
      </div>
    </div>
  );
}

function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !("IntersectionObserver" in window)) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about-is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    page.classList.add("about-motion-ready");
    page.querySelectorAll(".about-reveal").forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page" ref={pageRef}>
      <section className="about-hero" aria-labelledby="about-hero-title">
        <div className="about-hero-backdrop" aria-hidden="true">
          <span className="about-hero-particle about-hero-particle--one" />
          <span className="about-hero-particle about-hero-particle--two" />
          <span className="about-hero-particle about-hero-particle--three" />
          <span className="about-hero-particle about-hero-particle--four" />
        </div>
        <div className="about-shell about-hero-content">
          <p className="about-kicker about-reveal">
            <span className="about-kicker-bracket">[</span> WHO WE ARE{" "}
            <span className="about-kicker-bracket">]</span>
          </p>
          <h1 className="about-hero-title about-reveal" id="about-hero-title">
            Securing Knowledge.
            <br />
            <span className="about-gradient-text">Building Defenders.</span>
          </h1>
          <p className="about-hero-copy about-reveal">
            A community for curious minds to understand digital security, sharpen practical skills
            and help shape a safer online world.
          </p>
          <a className="about-scroll-cue about-reveal" href="#about-club">
            <span className="about-scroll-line" />
            Discover our mission
          </a>
        </div>
        <div className="about-hero-index" aria-hidden="true">
          <span>CYBERSECURITY</span>
          <span>COMMUNITY / 001</span>
        </div>
      </section>

      <section className="about-section about-club-section" id="about-club" aria-labelledby="about-club-title">
        <div className="about-shell about-club-layout">
          <div className="about-reveal">
            <ShieldVisual />
          </div>
          <div className="about-club-copy about-reveal">
            <p className="about-kicker">
              <span className="about-kicker-bracket">[</span> ABOUT US{" "}
              <span className="about-kicker-bracket">]</span>
            </p>
            <h2 className="about-section-title" id="about-club-title">
              A Community
              <br />
              Built for <span className="about-gradient-text">Security.</span>
            </h2>
            <p className="about-body-copy">
              We bring together people who want to make sense of cybersecurity and put that
              knowledge into practice. Through shared learning, hands-on exploration and a
              welcoming community, we create space to grow the skills and mindset that digital
              defense needs.
            </p>
            <ul className="about-value-list" aria-label="What we value">
              {["Learn", "Practice", "Collaborate", "Defend"].map((value, index) => (
                <li className="about-value-tag" key={value}>
                  <span className="about-value-index">0{index + 1}</span>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="about-section about-work-section"
        id="about-what-we-do"
        aria-labelledby="about-work-title"
      >
        <div className="about-shell">
          <div className="about-section-heading about-reveal">
            <p className="about-kicker">
              <span className="about-kicker-bracket">[</span> WHAT WE DO{" "}
              <span className="about-kicker-bracket">]</span>
            </p>
            <h2 className="about-section-title" id="about-work-title">
              Curiosity into <span className="about-gradient-text">Capability.</span>
            </h2>
            <p className="about-body-copy">
              Different paths into security. One community to explore them together.
            </p>
          </div>
          <div className="about-feature-grid">
            {features.map((feature, index) => (
              <article
                className={`about-feature-card about-feature-card--${feature.accent} about-reveal`}
                key={feature.title}
                style={{ "--about-card-delay": `${index * 85}ms` }}
              >
                <div className="about-feature-card-top">
                  <span className="about-feature-icon-wrap">
                    <FeatureIcon name={feature.icon} />
                  </span>
                  <span className="about-feature-number">0{index + 1}</span>
                </div>
                <h3 className="about-feature-title">{feature.title}</h3>
                <p className="about-feature-description">{feature.description}</p>
                <span className="about-feature-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-approach-section" aria-labelledby="about-approach-title">
        <div className="about-shell">
          <div className="about-section-heading about-reveal">
            <p className="about-kicker">
              <span className="about-kicker-bracket">[</span> OUR APPROACH{" "}
              <span className="about-kicker-bracket">]</span>
            </p>
            <h2 className="about-section-title" id="about-approach-title">
              From learning to <span className="about-gradient-text">doing.</span>
            </h2>
            <p className="about-body-copy">
              A shared journey that turns good questions into practical confidence.
            </p>
          </div>
          <ol className="about-timeline about-reveal">
            {approachSteps.map((step) => (
              <li className="about-timeline-step about-reveal" key={step.number}>
                <span className="about-timeline-marker">{step.number}</span>
                <div className="about-timeline-content">
                  <h3 className="about-timeline-title">{step.title}</h3>
                  <p className="about-timeline-description">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

    </main>
  );
}

export default About;
