import "./about.css";
import { motion } from "framer-motion";
import profileImg from "../../assets/mo.jpg"; // replace with your image path

export default function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-container">
        {/* Profile Image */}
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src={profileImg} alt="Moustafa Mahmoud" />
        </motion.div>

        {/* About Text */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p>
            Hi! I'm <strong>Moustafa Mahmoud</strong>, a passionate Front-End Developer with expertise in React.js, HTML, CSS, and JavaScript. I love creating interactive and responsive web applications with smooth user experiences.
          </p>

          <p>
            My goal is to build modern, clean, and efficient web solutions that delight users and help businesses grow.
          </p>

          <h3>My Skills:</h3>
          <ul className="skills-list">
            <li>React.js</li>
            <li>JavaScript (ES6+)</li>
            <li>HTML5 & CSS3</li>
            <li>Tailwind / Bootstrap</li>
            <li>Git & GitHub</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
