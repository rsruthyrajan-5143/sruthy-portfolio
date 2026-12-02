
import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certificates = [
  {
    title: "Programming, Data Structures and Algorithms using Python",
    organization: "NPTEL",
    type: "Course Certificate",
  },
  {
    title: "Frontend Development Internship",
    organization: "CodSoft",
    type: "Internship",
  },
  {
    title: "MangoDB",
    organization: "MangoDB",
    type: "Cource Certificate",
    certificate: "/certificates/mongodb.pdf",
  },
  {
    title: "Cyber Security Internship",
    organization: "Yrnovatech",
    type: "Certificate",
  },
];

export default function Certifications() {
  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-heading">
        <p className="section-tag">MY ACHIEVEMENTS</p>
        <h2>Certifications <span>& Learning</span></h2>
        <p>Courses and programs that support my learning journey.</p>
      </div>

      <div className="certifications-grid">
        {certificates.map((certificate, index) => (
          <motion.div
            className="certificate-card"
            key={certificate.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -7 }}
          >
            <div className="certificate-icon">
              <Award size={28} />
            </div>

            <p>{certificate.type}</p>
            <h3>{certificate.title}</h3>
            <span>{certificate.organization}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
