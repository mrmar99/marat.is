import { ExternalLink } from '../components/ExternalLink';
import { projects } from '../content/projects';

export function BuildingPage() {
  return (
    <ul className="projects">
      {projects.map((project) => (
        <li key={project.name} className="project">
          <h2 className="project-name">{project.name}</h2>
          <p className="description">{project.description}</p>
          <div className="stack">{project.stack.join(' · ')}</div>
          <div className="project-links">
            {project.links.map((link) => (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
