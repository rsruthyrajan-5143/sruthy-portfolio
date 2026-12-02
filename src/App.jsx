
import Background3D from "./components/Background3D";
import "./App.css";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#home">SR<span>.</span></a>
        <button
  className="menu-toggle"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? "✕" : "☰"}
</button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
          <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">Let's Talk ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="intro">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Hi, I'm <br />
            <span>Sruthy Rajan.</span>
          </h1>

          <h2>IT Student | Aspiring Developer</h2>

          <p className="description">
            Passionate about technology, creative problem solving
            and building meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/rsruthyrajan-5143" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/sruthy-rajan-168759378/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://leetcode.com/u/sruthy5143/" target="_blank" rel="noreferrer">LeetCode ↗</a>
          </div>
        </div>

        <Background3D />

        <div className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Education />
      <Experience />
      <Contact />
    </main>
  );
}

export default App;
