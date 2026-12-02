
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "CyberSafe",
    category: "Cybersecurity | Python",
    description:
      "A cybersecurity application designed to help users understand and explore online security.",
    status: "Live",
    link: "https://cybersafe-pn2jmkyugf8s3zucbuzspl.streamlit.app/",
  },
  {
    title: "LearnLens AI",
    category: "AI | Python | Streamlit",
    description:
      "An AI-powered learning platform with PDF tools, quizzes, flashcards and study assistance.",
    status: "In Progress",
  },
  {
    title: "SafeCircle",
    category: "Flutter | Mobile Application",
    description:
      "A personal safety application concept with journey sharing and safety check-ins.",
    status: "In Progress",
  },
  {
    title: "Web Security Testing",
    category: "Python | Flask",
    description:
      "A web application exploring security testing concepts and tools.",
    status: "Live",
    link: "https://websecuritytesting.onrender.com",
  },
  {
    title: "Resume Skill Gap Analyzer",
    category: "Python | AI",
    description:
      "A project designed to analyze resume skills and identify potential skill gaps.",
    status: "Project",
  },
  {
    title: "Expense Tracker",
    category: "HTML | CSS | JavaScript",
    description:
      "A responsive expense tracking application with local storage support.",
    status: "Project",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <p className="section-tag">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p>Ideas transformed into practical projects.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <div className="project-top">
              <span>{project.category}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-links">
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  <ExternalLink size={17} />
                  Live Demo
                </a>
              )}

              <a
                href="https://github.com/rsruthyrajan-5143"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
