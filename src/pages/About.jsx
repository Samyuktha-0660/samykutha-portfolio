
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";

const details = [
  { label: "Degree", value: "B.Tech Information Technology" },
  { label: "College", value: "Erode Sengunthar Engineering College" },
  { label: "Graduation", value: "June 2028" },
  { label: "CGPA", value: "8.5 / 10" },
];

export default function About() {
  return (
    <section className="inner-page">
      <Reveal>
        <motion.div
          className="page-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="eyebrow">01 / GET TO KNOW ME</span>
          <h1>About <span>Me.</span></h1>
          <p>A little introduction to who I am and what drives me.</p>
        </motion.div>
      </Reveal>

      <div className="about-layout">
        <Reveal direction="left">
          <motion.div className="glass-card about-main">
            <span className="card-label">MY INTRODUCTION</span>
            <h2>Curious mind.<br /><span>Creative thinking.</span></h2>

            <p>
              I'm Samyuktha V, a pre final-year Information Technology
              student at Erode Sengunthar Engineering College.
            </p>

            <p>
              I enjoy exploring technology, developing websites,
              building mobile applications and transforming ideas
              into useful digital solutions.
            </p>

            <p>
              Through internships, academic projects and technical
              competitions, I continue to improve my programming,
              teamwork and problem-solving skills.
            </p>
          </motion.div>
        </Reveal>

        <Reveal direction="right" delay={0.15}>
          <motion.div
            className="glass-card about-highlight"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <div className="about-symbol">✦</div>
            <span className="card-label">MY FOCUS</span>
            <h2>Building ideas<br />into reality.</h2>
            <p>
              Learning continuously. Creating thoughtfully.
              Growing through every experience.
            </p>
          </motion.div>
        </Reveal>
      </div>

      <div className="about-details">
        {details.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.12}>
            <motion.div className="glass-card detail-card">
              <span>{item.label}</span>
              <h3>{item.value}</h3>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
