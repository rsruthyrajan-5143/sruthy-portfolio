
import { motion } from "framer-motion";
import { Mail, Code2, BriefcaseBusiness, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <p className="section-tag">GET IN TOUCH</p>
        <h2>Let's <span>Connect</span></h2>
        <p>
          Have an opportunity or an interesting project?
          Feel free to reach out!
        </p>
      </div>

      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <a href="mailto:rsruthyrajan@gmail.com" className="contact-item">
          <Mail size={24} />
          <div>
            <h3>Email</h3>
            <p>rsruthyrajan@gmail.com</p>
          </div>
          <ArrowUpRight />
        </a>

        <a
          href="https://github.com/rsruthyrajan-5143"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          <Code2 size={24} />
          <div>
            <h3>GitHub</h3>
            <p>Explore my projects</p>
          </div>
          <ArrowUpRight />
        </a>

        <a
          href="https://www.linkedin.com/in/sruthy-rajan-168759378/"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          <BriefcaseBusiness size={24} />
          <div>
            <h3>LinkedIn</h3>
            <p>Connect with me</p>
          </div>
          <ArrowUpRight />
        </a>
      </motion.div>
    </section>
  );
}
