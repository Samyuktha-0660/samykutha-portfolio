
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../components/Reveal";

const certificates = [
  {
    no: "01",
    title: "Saiket Systems",
    subtitle: "Web Development Internship",
    type: "Online Internship",
    year: "2026",
    description: "Completed practical web development internship tasks and gained experience in building responsive applications.",
    icon: "💻",
  },
  {
    no: "02",
    title: "Syntecxhub",
    subtitle: "Web Development Internship",
    type: "Online Internship",
    year: "2026",
    description: "Successfully completed an online web development internship and gained practical development experience.",
    icon: "🌐",
  },
  {
    no: "03",
    title: "Browzone Info Tech",
    subtitle: "Frontend Development Internship",
    type: "Offline Internship",
    year: "2026",
    description: "Completed offline frontend development internship, working on website development and website-to-mobile-app conversion.",
    icon: "🖥️",
  },
  {
    no: "04",
    title: "Infosys",
    subtitle: "Course Completion Certificate",
    type: "Certification",
    year: "2026",
    description: "Successfully completed an Infosys learning program and strengthened technical knowledge.",
    icon: "🎓",
  },
  {
    no: "05",
    title: "Paper & Project Presentation",
    subtitle: "First Prize",
    type: "Achievement",
    year: "2026",
    description: "Received first prize for paper and project presentation at Erode Sengunthar Engineering College.",
    icon: "🏆",
  },
  {
    no: "06",
    title: "Kongu Engineering College",
    subtitle: "First Prize",
    type: "Achievement",
    year: "2026",
    description: "Received first prize for project presentation and innovation.",
    icon: "🥇",
  },
  {
    no: "07",
    title: "IEEE Event – KPR College",
    subtitle: "Special Appreciation Prize",
    type: "Recognition",
    year: "2026",
    description: "Received special appreciation for participation and contribution in an IEEE event.",
    icon: "⭐",
  },
];

export default function Achievements() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="inner-page">
      <Reveal>
        <div className="page-heading">
          <span className="eyebrow">05 / RECOGNITION</span>
          <h1>
            Certificates & <span>Achievements.</span>
          </h1>
          <p>Every milestone represents learning, dedication and growth.</p>
        </div>
      </Reveal>

      <div className="certificate-grid">
        {certificates.map((item, index) => (
          <Reveal
            key={item.no}
            delay={index * 0.08}
          >
            <motion.div
              className="glass-card certificate-card"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelected(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(item);
                }
              }}
            >
              <div className="certificate-top">
                <span>{item.icon}</span>
                <span className="certificate-number">{item.no}</span>
              </div>

              <span className="card-label">{item.type}</span>
              <h2>{item.title}</h2>
              <p>{item.subtitle}</p>

              <div className="certificate-bottom">
                <span>{item.year}</span>
                <span>View Details ↗</span>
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
              initial={{ opacity: 0, y: 35, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close certificate details"
              >
                ✕
              </button>

              <div className="certificate-popup-icon">
                {selected.icon}
              </div>

              <span className="eyebrow">
                {selected.type} · {selected.year}
              </span>

              <h2>{selected.title}</h2>
              <h3>{selected.subtitle}</h3>
              <p>{selected.description}</p>

              <button
                className="certificate-done"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
