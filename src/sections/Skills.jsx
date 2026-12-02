
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Database,
  Brain,
  Wrench,
  Smartphone
} from "lucide-react";

const skills = [
  { name: "Python", icon: Code2, level: "Learning & Building" },
  { name: "Java", icon: Code2, level: "Fundamentals" },
  { name: "HTML & CSS", icon: Globe, level: "Web Development" },
  { name: "JavaScript", icon: Code2, level: "Fundamentals" },
  { name: "AI & Machine Learning", icon: Brain, level: "Exploring" },
  { name: "Database", icon: Database, level: "Fundamentals" },
  { name: "Tools & GitHub", icon: Wrench, level: "Project Development" },
  { name: "Flutter", icon: Smartphone, level: "Exploring" },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <p className="section-tag">WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
        <p>Technologies and tools I'm learning and exploring.</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <Icon size={30} />
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
