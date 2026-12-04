import { projects, ProjectPage } from "./Projects";

export function Home() {
  const path = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "");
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
          <p className="summary">Software engineering student with an interest in full-stack development, systems, and the infrastructure behind them.</p>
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
              <figure className="dashboard" aria-label="Illustrative Mini-SIEM dashboard">
                <figcaption>MINI / SIEM</figcaption>
                <div className="dashboard-body">
                  <div className="dashboard-sidebar" aria-hidden="true">
                    <span>Dashboard</span><span>Events</span><span>Alerts</span><span>Incidents</span><span>Reports</span><span>Admin</span>
                  </div>
                  <div className="dashboard-content" aria-hidden="true">
                    <strong>Security overview</strong>
                    <div className="metrics"><span>Events<b>1,248</b></span><span>Alerts<b>36</b></span><span>Incidents<b>04</b></span></div>
                    <div className="dashboard-panels">
                      <div className="chart">
                        <svg viewBox="0 0 220 64" preserveAspectRatio="none">
                          <polyline points="0,51 22,42 43,47 64,25 84,35 105,7 128,30 149,17 171,42 194,12 220,0" />
                        </svg>
                      </div>
                      <div className="event-list"><i /><i /><i /><i /></div>
                    </div>
                  </div>
                </div>
              </figure>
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
          <p>I&apos;m a software engineering student at Sam Houston State University. I enjoy understanding how things work, from the applications people interact with to the infrastructure that makes them possible.</p>
          <p>Outside of coursework, I spend my time experimenting with self-hosted infrastructure, hardware, and software projects that challenge me to learn something new.</p>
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
