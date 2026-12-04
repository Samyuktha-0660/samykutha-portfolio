
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";

const jobs = [
  {
    role: "Web Development Intern",
    company: "Saiket Systems",
    mode: "Online Internship",
    description:
      "Worked on practical web development tasks and developed responsive web applications.",
  },
  {
    role: "Web Development Intern",
    company: "Syntecxhub",
    mode: "Online Internship",
    description:
      "Gained experience in frontend development and website implementation.",
  },
  {
    role: "Frontend Development Intern",
    company: "Browzone Info Tech",
    mode: "Offline Internship",
    description:
      "Worked on frontend website development and converting a website into a mobile application.",
  },
];

export default function Experience() {
  return (
    <section className="inner-page">
      <Reveal>
        <div className="page-heading">
          <span className="eyebrow">03 / MY JOURNEY</span>
          <h1>Experience & <span>Growth.</span></h1>
          <p>Learning through real-world projects and internships.</p>
        </div>
      </Reveal>

      <div className="experience-list">
        {jobs.map((job, index) => (
          <Reveal
            key={job.company}
            direction="right"
            delay={index * 0.15}
          >
            <motion.div
              className="glass-card experience-item"
              whileHover={{ x: 8, scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <div className="experience-number">
                0{index + 1}
              </div>

              <div>
                <span className="card-label">{job.mode}</span>
                <h2>{job.role}</h2>
                <h3>{job.company}</h3>
                <p>{job.description}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
