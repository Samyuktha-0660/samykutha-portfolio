
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";

const categories = [
  {
    title: "Programming",
    icon: "⌘",
    skills: ["Python", "JavaScript", "Dart"],
  },
  {
    title: "Web Development",
    icon: "🌐",
    skills: ["HTML", "CSS", "React", "Responsive Design"],
  },
  {
    title: "Mobile Development",
    icon: "📱",
    skills: ["Flutter", "Dart", "Mobile UI"],
  },
  {
    title: "Tools & Platforms",
    icon: "⚙",
    skills: ["VS Code", "GitHub", "MySQL", "Microsoft Office"],
  },
];

export default function Skills() {
  return (
    <section className="inner-page">
      <Reveal>
        <div className="page-heading">
          <span className="eyebrow">02 / MY TOOLKIT</span>
          <h1>Skills & <span>Expertise.</span></h1>
          <p>Technologies and tools I use to bring ideas to life.</p>
        </div>
      </Reveal>

      <div className="skills-categories">
        {categories.map((category, index) => (
          <Reveal key={category.title} delay={index * 0.12}>
            <motion.div
              className="glass-card skill-category"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="category-icon">{category.icon}</div>
              <h2>{category.title}</h2>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
