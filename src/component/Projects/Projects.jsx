import "./projects.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faChrome } from "@fortawesome/free-brands-svg-icons";

const projectsData = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with React and modern CSS.",
    tech: ["React", "CSS", "Vite"],
    github: "https://github.com/MoMo750",
    live: "#",
  },
  {
    title: "E-Commerce App",
    description: "Online store with cart, authentication, and payment flow.",
    tech: ["React", "API", "Context"],
    github: "#",
    live: "#",
  },
  {
    title: "Dashboard App",
    description: "Admin dashboard with charts and data management.",
    tech: ["React", "Charts", "Responsive"],
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faGithub} /> Code
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faChrome} /> Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
