
import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("Message sent successfully! ❤️");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("Message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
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
              disabled={loading}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {loading ? "Sending..." : "Send Message ↗"}
            </motion.button>

            {status && <p role="status">{status}</p>}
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
