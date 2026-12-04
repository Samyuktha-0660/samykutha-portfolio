
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../components/Reveal";

const projects = [
  {
    no: "01",
    name: "Nirai`",
    category: "Flutter | Dart",
    description: "A mobile application concept focused on delivering a simple and user-friendly digital experience.",
    problem: "Making digital interactions accessible and easy to use.",
    features: [
      "Mobile-friendly interface",
      "Simple navigation",
      "Flutter-based application",
    ],
    tech: ["Flutter", "Dart"],
  },
  {
    no: "02",
    name: "Disaster Relief Inventory & Distribution System",
    category: "Web Application",
    description: "A digital system concept to organize relief inventory and support distribution during disasters.",
    problem: "Tracking and coordinating relief materials efficiently during emergency situations.",
    features: [
      "Inventory tracking",
      "Relief material organization",
      "Distribution coordination",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    no: "03",
    name: "ShadowTrace AI",
    category: "AI | Investigation Intelligence",
    description: "An investigation intelligence concept designed to help organize evidence and support analysis.",
    problem: "Managing multiple evidence sources and reviewing relevant investigation information.",
    features: [
      "Evidence organization",
      "AI-assisted analysis concept",
      "Investigation dashboard concept",
    ],
    tech: ["AI", "Web Development"],
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="inner-page">
      <Reveal>
        <div className="page-heading">
          <span className="eyebrow">04 / MY WORK</span>
          <h1>
            Projects & <span>Creation.</span>
          </h1>
          <p>Exploring ideas and building meaningful digital experiences.</p>
        </div>
      </Reveal>

      <div className="experience-list">
        {projects.map((project, index) => (
          <Reveal
            key={project.no}
            direction="right"
            delay={index * 0.15}
          >
            <motion.div
              className="glass-card experience-item project-clickable"
              whileHover={{ x: 8, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
            >
              <div className="experience-number">{project.no}</div>

              <div>
                <span className="card-label">{project.category}</span>
                <h2>{project.name}</h2>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <span className="project-view-more">
                  Explore project ↗
                </span>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="project-modal glass-card"
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
              >
                ✕
              </button>

              <span className="eyebrow">
                PROJECT {selected.no}
              </span>

              <h2>{selected.name}</h2>

              <span className="card-label">
                {selected.category}
              </span>

              <h3>Overview</h3>
              <p>{selected.description}</p>

              <h3>Problem Statement</h3>
              <p>{selected.problem}</p>

              <h3>Key Features</h3>
              <ul>
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <h3>Technologies</h3>
              <div className="project-tech">
                {selected.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
