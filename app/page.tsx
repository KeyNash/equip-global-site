const sections = [
  { href: "#about", label: "About" },
  { href: "#focus", label: "Our focus" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Equip Global home">
          <span className="wordmark-symbol" aria-hidden="true">E</span>
          <span>Equip <b>Global</b></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map((section) => (
            <a href={section.href} key={section.href}>{section.label}</a>
          ))}
        </nav>

        <a className="header-link" href="#contact">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Faith formed for service</p>
          <h1 id="hero-title">Know the Word.<br /><span>Live it out.</span></h1>
          <p className="hero-description">
            Equip Global helps followers of Jesus grow in their understanding of God’s Word and the Christian faith, so they can make a greater impact in the world around them.
          </p>
          <div className="hero-actions">
            <a className="button button-lime" href="#focus">Discover our focus <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#about">Meet Equip Global <span aria-hidden="true">→</span></a>
          </div>
          <p className="review-note">Draft wording · awaiting client approval</p>
        </div>

        <div className="hero-art" role="img" aria-label="Temporary illustration placeholder for an approved Equip Global ministry photograph">
          <div className="art-grid" aria-hidden="true" />
          <div className="art-orbit orbit-one" aria-hidden="true" />
          <div className="art-orbit orbit-two" aria-hidden="true" />
          <div className="art-cross" aria-hidden="true"><span /><i /></div>
          <div className="art-caption">
            <span className="caption-index">01 / FIELD STORY</span>
            <span>Approved ministry photo <b>TO BE REPLACED</b></span>
          </div>
          <span className="art-side-label">KENYA · FOCUS TO CONFIRM</span>
        </div>
        <div className="hero-bottomline"><span>ROOTED IN SCRIPTURE</span><span>READY TO SERVE <i aria-hidden="true">✳</i></span></div>
      </section>

      <section className="mission section-light" id="about" aria-labelledby="mission-title">
        <div className="section-kicker"><span>01</span><span>THE PURPOSE</span></div>
        <div className="mission-content">
          <h2 id="mission-title">Deeper understanding.<br />A wider <em>impact.</em></h2>
          <div className="mission-aside">
            <p>Equip Global was founded to equip followers of Jesus with a deeper understanding of God’s Word and the Christian faith.</p>
            <span className="confirmation-label">Mission wording to confirm with Brad</span>
          </div>
        </div>
        <div className="mission-rule"><span>LEARN WITH PURPOSE</span><span className="rule-line" /><span>SERVE WITH CONVICTION</span></div>
      </section>

      <section className="focus section-dark" id="focus" aria-labelledby="focus-title">
        <div className="section-kicker"><span>02</span><span>THE CURRENT FOCUS · CONFIRM</span></div>
        <div className="focus-grid">
          <div className="focus-heading">
            <p className="eyebrow"><span className="eyebrow-dot" /> Kenya</p>
            <h2 id="focus-title">Equipping those<br />who <span>shepherd.</span></h2>
          </div>
          <div className="focus-copy">
            <p>The existing profile describes Brad working with pastors in Kenya to help them better understand and preach the Word of God.</p>
            <p className="small-copy">The exact activities, locations, and current details still need client confirmation. We’ll replace this draft with approved information.</p>
            <a className="button button-outline" href="#contact">Ask about the work <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="focus-mark" aria-hidden="true">EG<span>·</span></div>
      </section>

      <section className="closing section-light">
        <div className="section-kicker"><span>03</span><span>A LINE FROM THE SUPPLIED CARD · CONFIRM SOURCE</span></div>
        <blockquote>“...so that we may present every person complete in Christ.”</blockquote>
        <p className="confirmation-label">Exact wording and scripture reference to be approved</p>
      </section>

      <section className="contact section-lime" id="contact" aria-labelledby="contact-title">
        <div className="contact-top"><span>04 / KEEP THE CONVERSATION GOING</span><span className="contact-symbol" aria-hidden="true">↗</span></div>
        <div className="contact-content">
          <h2 id="contact-title">Let’s talk<br />about the <em>mission.</em></h2>
          <div className="contact-aside">
            <p>For questions about Equip Global, get in touch with Brad Kramer.</p>
            <span className="confirmation-label">Contact details require confirmation before publishing</span>
          <span className="button button-dark is-disabled" aria-disabled="true">Email link to be confirmed</span>
          </div>
        </div>
        <div className="contact-foot"><span>Brad Kramer · President [confirm title]</span><span>Temporary contact link · verify email first</span></div>
      </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-symbol" aria-hidden="true">E</span><span>Equip <b>Global</b></span></a>
        <span>DEEPER UNDERSTANDING · GREATER IMPACT</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
