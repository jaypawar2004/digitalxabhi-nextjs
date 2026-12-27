import Link from "next/link";
import GrowthDiagnosticForm from "./components/GrowthDiagnosticForm";
import Testimonials from "./components/Testimonials";
import Image from "next/image";

const services = [
  [
    "◉",
    "Meta Ads",
    "Facebook and Instagram campaigns for awareness, leads, WhatsApp enquiries and online sales.",
  ],
  [
    "⌕",
    "Google Ads",
    "Search and PPC campaigns that connect your business with people actively looking for your services.",
  ],
  [
    "↗",
    "Lead Generation",
    "Audience research, campaign funnels and lead capture designed to generate relevant enquiries.",
  ],
  [
    "▤",
    "Social Media Management",
    "Consistent social content and account management to strengthen your brand presence.",
  ],
  [
    "▣",
    "Landing Pages & Websites",
    "Clear, mobile-friendly experiences built to support your campaigns and improve conversions.",
  ],
  [
    "⌁",
    "Tracking & Optimization",
    "Pixel, conversion tracking and ongoing testing to make campaign decisions with better data.",
  ],
];

const cases = [
  {
    visual: "realestate",
    label: "REAL ESTATE · LEAD GENERATION",
    title: "Real Estate Campaigns",
    intro: "Lead generation campaigns for property-focused businesses.",
    result: "1,000+",
    detail:
      "Qualified leads generated over 3 months across real estate campaigns.",
    tag: "Meta Ads · Lead Gen",
  },
  {
    visual: "travel",
    label: "TRAVEL · WHATSAPP LEADS",
    title: "Travel Agency Campaign",
    intro: "WhatsApp-focused campaigns for travel enquiries.",
    result: "1,755",
    detail: "WhatsApp conversations from ₹43,898 reported ad spend.",
    tag: "Travel · WhatsApp",
  },
  {
    visual: "ecom",
    label: "E-COMMERCE · PRODUCT SALES",
    title: "Steam Tech",
    intro: "Lead generation for a specialist cleaning equipment business.",
    result: "337 leads",
    detail: "Reported from $2,255.35 ad spend; one reported sale of $3,899.35.",
    tag: "E-commerce · Performance",
  },
];

const steps = [
  [
    "01 / DISCOVER",
    "Understand the business",
    "Goals, offer, audience, market and current challenges.",
  ],
  [
    "02 / PLAN",
    "Build the strategy",
    "Channel selection, budget direction, funnel and tracking plan.",
  ],
  [
    "03 / LAUNCH",
    "Execute & optimize",
    "Launch campaigns, test creative and refine targeting.",
  ],
  [
    "04 / IMPROVE",
    "Report & scale",
    "Review meaningful metrics and identify the next opportunities.",
  ],
];

const contact = [
  [
    "☏",
    "WhatsApp",
    "Replace with your business WhatsApp number",
    "https://wa.me/918358097389",
  ],
  [
    "✉",
    "Email",
    "Replace with your professional email address",
    "mailto:YOUR-EMAIL@example.com",
  ],
  [
    "▦",
    "Book a Call",
    "Add your Calendly booking link",
    "https://calendly.com/digitalxabhi/30min?hide_gdpr_banner=1",
  ],
  [
    "↗",
    "Full Portfolio",
    "Explore selected work and project details",
    "https://bit.ly/Portfolio-digitalxabhi",
  ],
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="DigitalXAbhi home">
      <span className="brandmark">
        <Image
          src="/image/Digitalxabhi_logo.jpeg"
          alt="DigitalXAbhi Logo"
          width={55}
          height={55}
          priority
          className="nav-logo-img"
        />
      </span>
      <span>DigitalXAbhi</span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <header className="wrap nav">
        <Brand />
        <nav className="navlinks" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#results">Results</a>
          <a href="#client">Clients</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="btn primary" href="#contact">
            Let&apos;s Talk ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="wrap hero" id="home">
          <div>
            <span className="eyebrow">
              <i className="dot" /> Performance Marketing Specialist
            </span>
            <h1>
              Turn your ad spend into{" "}
              <span className="gradient">measurable growth.</span>
            </h1>
            <p className="lead">
              I help ambitious businesses attract qualified leads and grow sales
              through strategic Meta Ads, Google Ads and conversion-focused
              marketing.
            </p>
            <div className="actions">
              <a className="btn primary" href="/calendly">
                Book a strategy call ↗
              </a>
              <a
                className="btn secondary"
                href="https://bit.ly/Portfolio-digitalxabhi"
                target="_blank"
                rel="noopener noreferrer"
              >
                View portfolio ↗
              </a>
            </div>
            <div className="proof">
              <span>
                <strong>4+ Years</strong>
                <br />
                Experience
              </span>
              <span>•</span>
              <span>
                <strong>50+ Projects</strong>
                <br />
                Across industries
              </span>
              <span>•</span>
              <span>
                <strong>ROI-focused</strong>
                <br />
                Campaign strategy
              </span>
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="Illustrative marketing analytics dashboard"
          >
            <div className="orb one" />
            <div className="orb two" />
            <div className="dash">
              <div className="dashhead">
                <span>Campaign overview</span>
                <span className="pill">● Performance view</span>
              </div>
              <div className="dashsub">Illustrative dashboard visual</div>
              <div className="metricrow">
                <div className="metric">
                  <small>Campaign reach</small>
                  <b>↑ Growth</b>
                </div>
                <div className="metric">
                  <small>Lead quality</small>
                  <b>◎ Focus</b>
                </div>
              </div>
              <div className="bars">
                {[35, 52, 43, 72, 61, 88, 100].map((height, i) => (
                  <i key={i} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="dashfoot">
                <span>Campaign optimization</span>
                <span>Strategy → Results</span>
              </div>
            </div>
            <div className="floatcard">
              Built around business outcomes<span>Leads • Sales • Growth</span>
            </div>
          </div>
        </section>
        <GrowthDiagnosticForm />
        {/* <CalendlySlots /> */}
        <section className="section white">
          <div className="wrap center">
            <div className="kicker">Experience at a glance</div>
            <h2 className="h2">Marketing built around outcomes</h2>
            <p className="sub">
              A practical, performance-first approach to helping brands reach
              the right people and turn attention into action.
            </p>
            <div className="stats">
              <div className="stat">
                <b>4+</b>
                <span>Years of experience</span>
              </div>
              <div className="stat">
                <b>50+</b>
                <span>Projects worked on</span>
              </div>
              <div className="stat">
                <b>3</b>
                <span>Core growth channels</span>
              </div>
              <div className="stat">
                <b>ROI</b>
                <span>Focused execution</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap center">
            <div className="kicker">What I do</div>
            <h2 className="h2">Full-funnel digital growth services</h2>
            <p className="sub">
              From finding your audience to improving conversion, every activity
              has a clear purpose.
            </p>
            <div className="services">
              {services.map(([icon, title, description]) => (
                <article className="service" key={title}>
                  <div className="ico">{icon}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section white" id="results">
          <div className="wrap center">
            <div className="kicker">Selected campaign snapshots</div>
            <h2 className="h2">Proof through campaign experience</h2>
            <p className="sub">
              A few examples of work across travel, real estate and e-commerce.
              Figures are campaign-specific, not guaranteed outcomes.
            </p>
            <div className="casegrid">
              {cases.map((item) => (
                <article className="case" key={item.title}>
                  <div className={`casevisual ${item.visual}`}>
                    {item.label}
                  </div>
                  <div className="casebody">
                    <h3>{item.title}</h3>
                    <p>{item.intro}</p>
                    <div className="result">{item.result}</div>
                    <p>{item.detail}</p>
                    <span className="tag">{item.tag}</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="disclaimer">
              Campaign figures reflect previously reported results and should be
              validated against final client reports before external
              publication.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap center">
            <div className="kicker">How we work</div>
            <h2 className="h2">A clear process. No guesswork.</h2>
            <p className="sub">
              A structured approach that keeps strategy, execution and learning
              connected.
            </p>
            <div className="steps">
              {steps.map(([number, title, description]) => (
                <div className="step" key={number}>
                  <span className="num">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section" id="client">
        <Testimonials />

        </section>
        <section className="section white" id="about">
          <div className="wrap">
            <div className="center">
              <div className="kicker">About DigitalXAbhi</div>
              <h2 className="h2">A hands-on partner for business growth</h2>
            </div>
            <div className="aboutgrid">
              <div className="aboutcard">
                <div className="aboutinitial">
                  <Image
                    src="/image/Digitalxabhi_logo.jpeg"
                    alt="DigitalXAbhi Logo"
                    width={180}
                    height={180}
                    priority
                  />
                </div>
                <div>
                  <small>DIGITALXABHI</small>
                  <br />
                  <strong>Performance Marketing</strong>
                </div>
              </div>
              <div className="aboutcopy">
                <p>
                  I&apos;m Abhishek, a performance marketer focused on helping
                  businesses grow through paid advertising and practical digital
                  strategies. My work spans lead generation and e-commerce
                  campaigns across industries including travel, real estate and
                  product businesses.
                </p>
                <p>
                  I believe good marketing is more than clicks. It is about
                  understanding the customer journey, measuring what matters and
                  improving campaigns through consistent testing.
                </p>
                <div className="checks">
                  <div className="check">Strategy-led campaigns</div>
                  <div className="check">Transparent communication</div>
                  <div className="check">Conversion-focused thinking</div>
                  <div className="check">Continuous optimization</div>
                </div>
                <div className="aboutaction">
                  <a
                    className="btn secondary"
                    href="https://bit.ly/Portfolio-digitalxabhi"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    See detailed portfolio ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="cta">
              <div>
                <h2>Ready to grow with a smarter ad strategy?</h2>
                <p>
                  Tell me about your business, goals and target market.
                  Let&apos;s map out the next step.
                </p>
              </div>
              <a className="btn" href="#contact">
                Let&apos;s discuss your goals ↗
              </a>
            </div>
          </div>
        </section>

        <section className="section white" id="contact">
          <div className="wrap center">
            <div className="kicker">Get in touch</div>
            <h2 className="h2">Let&apos;s make your next campaign count.</h2>
            <p className="sub">
              Share a little about your business and what you want to achieve.
              I&apos;ll get back to you to discuss a suitable approach.
            </p>
            <div className="contactgrid">
              {contact.map(([icon, title, description, href]) => (
                <a
                  className="contactbox"
                  href={href}
                  key={title}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  rel={
                    href.startsWith("https://")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <div className="ico">{icon}</div>
                  <b>{title}</b>
                  <span>{description}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <Brand />
          <span>
            © {new Date().getFullYear()} DigitalXAbhi. All rights reserved.
          </span>
          <span>Performance Marketing · Meta Ads · Google Ads</span>
        </div>
      </footer>
    </>
  );
}
