
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="about-section" id="about">
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="section-tag">GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-description">
          I'm an Information Technology student at
          K. Ramakrishnan College of Engineering,
          passionate about exploring technology and
          building creative solutions to real-world problems.
        </p>

        <p className="about-description">
          I enjoy working with Python, web technologies
          and AI-based applications. I'm continuously
          learning new skills and turning ideas into
          meaningful projects.
        </p>

        <div className="about-details">
          <div>
            <h3>2029</h3>
            <p>Graduation Year</p>
          </div>
          <div>
            <h3>8.1</h3>
            <p>Current CGPA</p>
          </div>
          <div>
            <h3>B.Tech</h3>
            <p>Information Technology</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
