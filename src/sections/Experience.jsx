
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      year: "2026",
      role: "Frontend Development Intern",
      company: "CodSoft",
      description:
        "Completed frontend development tasks and built an Expense Tracker application using HTML, CSS and JavaScript.",
    },
    {
      year: "2026",
      role: "Cyber Security Intern",
      company: "Yrnovatech",
      description:
        "Completed an internship in the Cyber Security domain and gained practical exposure to cybersecurity concepts.",
    },
  ];

  return (
    <section className="education-section" id="experience">
      <div className="education-heading">
        <p className="section-tag">MY PROFESSIONAL JOURNEY</p>
        <h2>My <span>Experience</span></h2>
      </div>

      {experiences.map((item, index) => (
        <motion.div
          className="education-card"
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: index * 0.2 }}
          viewport={{ once: true }}
        >
          <div className="education-icon">
            <BriefcaseBusiness size={32} />
          </div>

          <p className="education-year">{item.year}</p>

          <h3>{item.role}</h3>

          <h4>{item.company}</h4>

          <p className="college-name">{item.description}</p>
        </motion.div>
      ))}
    </section>
  );
}
