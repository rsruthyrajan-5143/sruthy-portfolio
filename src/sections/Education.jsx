
import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, Award } from "lucide-react";

export default function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-heading">
        <p className="section-tag">MY ACADEMIC JOURNEY</p>
        <h2>My <span>Education</span></h2>
      </div>

      <motion.div
        className="education-timeline"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="timeline-left">
          <div className="education-icon">
            <GraduationCap size={32} />
          </div>
          <div className="timeline-line"></div>
        </div>

        <div className="education-details">
          <p className="education-year">
            <CalendarDays size={16} /> 2025 – 2029
          </p>

          <h3>Bachelor of Technology</h3>
          <h4>Information Technology</h4>

          <p className="college-name">
            K. Ramakrishnan College of Engineering
          </p>

          <div className="education-cgpa">
            <Award size={18} />
            CGPA: <span>8.1</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
