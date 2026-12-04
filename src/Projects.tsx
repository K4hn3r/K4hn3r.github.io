export const projects = [
  {
    slug: "mini-siem",
    title: "Mini-SIEM",
    description: "A security event management capstone for monitoring events, detecting suspicious activity, and investigating incidents.",
    stack: ["React", "Spring Boot", "PostgreSQL"],
  },
  {
    slug: "homelab",
    title: "Homelab",
    description: "A personal infrastructure project centered on self-hosted services, networking, monitoring, and Linux server administration.",
    stack: ["Linux", "Docker", "Grafana", "Nginx"],
  },
  {
    slug: "clone-hero",
    title: "Clone Hero",
    description: "A custom standalone rhythm game hardware project powered by a Raspberry Pi.",
    stack: ["Raspberry Pi", "Android", "Hardware"],
  },
];

type Project = (typeof projects)[number];

export function ProjectPage({ project }: { project?: Project }) {
  if (project) {
    return (
      <main className="container project-page">
        <a href="/projects/">All projects</a>
        <h1>{project.title}</h1>
        <p className="summary">{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </main>
    );
  }

  return (
    <main className="container project-page">
      <h1>Projects</h1>
      <div className="projects">
        {projects.map(({ slug, title, description }) => (
          <article className="project" key={slug}>
            <h2>{title}</h2>
            <p className="summary">{description}</p>
            <a href={`/projects/${slug}/`} aria-label={`View ${title}`}>View project</a>
          </article>
        ))}
      </div>
    </main>
  );
}
