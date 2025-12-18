import "./contact.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact Me</h2>

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <h3>Let’s work together</h3>
          <p>
            Feel free to reach out for collaborations or just a friendly hello 👋
          </p>

          <div className="info-item">
            <FontAwesomeIcon icon={faEnvelope} />
            <span>mmustafa6628@email.com</span>
          </div>

          <div className="info-item">
            <FontAwesomeIcon icon={faPhone} />
            <span>+20 109 874 5515</span>
          </div>

          <div className="info-item">
            <FontAwesomeIcon icon={faLocationDot} />
            <span>Egypt</span>
          </div>

          <a
            href="https://wa.me/201098745515?text=Hello%20Mostafa"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
