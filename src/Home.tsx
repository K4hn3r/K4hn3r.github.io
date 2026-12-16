import { projects, ProjectPage } from "./Projects";

export function Home({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/index\.html$/, "").replace(/\/$/, "");
  const project = projects.find(({ slug }) => path === `/projects/${slug}`);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="/" aria-label="Kahner Rodriguez home">kr<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="/projects/">Work</a>
            <a href="/#about">About</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      {path === "/projects" || project ? <ProjectPage project={project} /> : <main className="container">
        <section className="hero" aria-labelledby="hero-title">
          <p className="availability">Open to opportunities</p>
          <p className="intro">Hey, I&apos;m Kahner.</p>
          <h1 id="hero-title">Building software.<br /><span>Solving problems.</span></h1>
          <p className="summary">Recent graduate (B.S., Sam Houston State University, December 2026) with a double major in Software Engineering and Computing Science with a focus on Information Systems and an interest in full-stack development, systems, and the infrastructure behind them.</p>
          <div className="actions">
            <a className="button primary" href="#work">Explore my work</a>
            <a className="button" href="https://github.com/K4hn3r">GitHub</a>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <p className="eyebrow">01 / Selected work</p>
          <h2 id="work-title">Things I&apos;ve built.</h2>
          <div className="projects">
            <article className="project featured">
              <div>
                <p className="eyebrow">Featured · Capstone project</p>
                <h3>Mini-SIEM</h3>
                <p>A security event management platform for monitoring, detection, and incident investigation.</p>
                <ul className="tags" aria-label="Technologies">
                  <li>React</li><li>Spring Boot</li><li>PostgreSQL</li>
                </ul>
                <a href="/projects/mini-siem/">Case study</a>
              </div>
              <a className="dashboard-link" href="https://siem.kahner.dev" aria-label="Open the live Barbie’s DreamSOC dashboard">
                <img
                  className="dashboard"
                  src="/assets/siem-dashboard.png"
                  alt="Barbie’s DreamSOC dashboard with alert totals, incident status, a trend chart, and recent high-priority alerts"
                  width="1917"
                  height="962"
                />
              </a>
            </article>
            <article className="project">
              <span className="project-icon server-icon" aria-hidden="true"><i /><i /></span>
              <h3>Personal infrastructure</h3>
              <p>Self-hosted services, networking, monitoring, and Linux server administration.</p>
              <p className="stack">Linux · Docker · Grafana · Nginx</p>
              <a href="/projects/homelab/">Explore infrastructure</a>
            </article>
            <article className="project">
              <span className="project-icon terminal-icon" aria-hidden="true">&gt;_</span>
              <h3>Embedded systems</h3>
              <p>Custom standalone rhythm game hardware powered by a Raspberry Pi.</p>
              <p className="stack">Raspberry Pi · Android · Hardware</p>
              <a href="/projects/clone-hero/">View project</a>
            </article>
          </div>
        </section>

        <section className="info" id="about" aria-labelledby="about-title">
          <p className="eyebrow">02 / About me</p>
          <h2 id="about-title">Curiosity drives everything I build.</h2>
          <p>I&apos;m a recent graduate of Sam Houston State University with a double major in Software Engineering and Computing Science with a focus on Information Systems. I enjoy understanding how things work, from the applications people interact with to the infrastructure that makes them possible.</p>
          <p>In my own time, I experiment with self-hosted infrastructure, hardware, and software projects that challenge me to learn something new.</p>
          <dl className="about-facts">
            <div><dt>Education</dt><dd>Sam Houston State University</dd></div>
            <div><dt>Based in</dt><dd>Texas, United States</dd></div>
            <div><dt>Focus</dt><dd>Software Engineering</dd></div>
            <div><dt>Availability</dt><dd>Open to opportunities</dd></div>
          </dl>
        </section>
        <section className="info" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Get in touch</h2>
          <a href="mailto:kahner@kahner.dev">kahner@kahner.dev</a>
        </section>
      </main>}
    </>
  );
}
