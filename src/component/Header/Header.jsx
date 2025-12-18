import { useState } from "react";
import "./header.css";
import "../../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub , faLinkedin , faWhatsapp} from "@fortawesome/free-brands-svg-icons";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="nav-container">
        {/* Logo */}
        <div className="logo">
          Mostafa<span></span>
        </div>

        {/* Navigation */}
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Mobile menu button */}
        <span className="menu-btn" onClick={() => setIsOpen(true)}>
          ☰
        </span>
      </div>

      {/* Media Navigation */}
      <div className={`media-navigation ${isOpen ? "active" : ""}`}>
        <span className="close-nav" onClick={() => setIsOpen(false)}>
          ×
        </span>

        <nav className="media-nav">
          <a href="#home" onClick={() => setIsOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setIsOpen(false)}>
            About
          </a>
          <a href="#skills" onClick={() => setIsOpen(false)}>
            Skills
          </a>
          <a href="#projects" onClick={() => setIsOpen(false)}>
            Projects
          </a>
          <a href="#contact" onClick={() => setIsOpen(false)}>
            Contact
          </a>
        </nav>

        <div className="my-media">
          <>
          <a  className="social-link linkedin" target="_blank" href="https://www.linkedin.com/in/mustafa-mahmoud-03006425a/"><FontAwesomeIcon icon={faLinkedin} /></a>
          <a  className="social-link github" target="_blank" href="https://github.com/MoMo750"><FontAwesomeIcon icon={faGithub} /></a>
          <a  className="social-link whatsapp" target="_blank"  rel="noopener noreferrer" href="https://wa.me/201098745515?text=Hello%20Mostafa"><FontAwesomeIcon icon={faWhatsapp} /></a>
          </>
        </div>
      </div>
    </header>
  );
}
