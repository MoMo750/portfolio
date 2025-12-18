import "./landing.css";
import { motion, useViewportScroll, useTransform } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Typewriter } from "react-simple-typewriter";

export default function Landing() {
  const { scrollY } = useViewportScroll();

  // Parallax effect: background moves slower than scroll
  const y1 = useTransform(scrollY, [0, 500], [0, -50]); // slow move
  const y2 = useTransform(scrollY, [0, 500], [0, -100]); // faster move

  return (
    <section className="landing" id="home">
      {/* Background Layers */}
      <motion.div className="parallax-layer layer1" style={{ y: y1 }} />
      <motion.div className="parallax-layer layer2" style={{ y: y2 }} />

      {/* Foreground Content */}
      <motion.div
        className="landing-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hi, I'm <span>Moustafa Mahmoud</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="typewriter-text"
        >
          <Typewriter
            words={["Front-End Developer", "React.js Enthusiast", "UI/UX Lover"]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </motion.p>

        <motion.div
          className="landing-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="#contact" className="btn secondary">Contact Me</a>
        </motion.div>

        <motion.div
          className="landing-social"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a href="https://github.com/MoMo750" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faGithub} /></a>
          <a href="https://www.linkedin.com/in/mustafa-mahmoud-03006425a/" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faLinkedin} /></a>
          <a href="https://wa.me/201098745515" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faWhatsapp} /></a>
        </motion.div>
      </motion.div>
    </section>
  );
}
