
import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailBody = `
Hello Samyuktha,

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}
    `;

    const mailtoLink =
      `mailto:visusamyu@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="inner-page contact-page">
      <Reveal>
        <motion.div
          className="contact-glass"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">06 / GET IN TOUCH</span>

          <h1>
            Let's create<br />
            <span>something great.</span>
          </h1>

          <p>
            Have an opportunity, project idea or just want to connect?
            I'd be happy to hear from you.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-input-row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <motion.button
              type="submit"
              className="primary-button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Send Message ↗
            </motion.button>
          </form>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a href="mailto:visusamyu@gmail.com">
              Email ↗
            </a>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
