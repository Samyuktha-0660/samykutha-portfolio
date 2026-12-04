
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  return (
    <section className="home-page">
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <div className="home-content">
        <motion.div
          className="availability"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </motion.div>

        <motion.p
          className="home-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          HELLO, I'M SAMYUKTHA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Creating Digital
          <br />
          <span>Experiences.</span>
        </motion.h1>

        <motion.div
          className="typing-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <span>I'm a </span>

          <TypeAnimation
            sequence={[
              "Frontend Developer",
              1800,
              "App Developer",
              1800,
              "Tech Enthusiast",
              1800,
              "Creative Problem Solver",
              1800,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        <motion.p
          className="home-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          I'm a pre final year Information Technology student passionate
          about web development, mobile applications and innovative
          technology solutions.
        </motion.p>

        <motion.div
          className="home-buttons"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a href="/projects" className="primary-button">
            Explore My Work ↗
          </a>


<div className="resume-actions">
  <a
    href="/resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="primary-button"
  >
    View Resume ↗
  </a>

  <a
    href="/resume.pdf"
    download="Samyuktha_Resume.pdf"
    className="secondary-button"
  >
    Download Resume ↓
  </a>
</div>
        </motion.div>

        <div className="home-stats">
          <div>
            <h2>8.5</h2>
            <p>CGPA</p>
          </div>

          <div>
            <h2>03+</h2>
            <p>Internships</p>
          </div>

          <div>
            <h2>02+</h2>
            <p>Awards</p>
          </div>
        </div>
      </div>

      <motion.div
        className="floating-profile"
        animate={{ y: [0, -15, 0], rotate: [0, 1, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img
          src="/profile.jpg"
          alt="Samyuktha"
          className="home-profile-photo"
        />
      </motion.div>
    </section>
  );
}
