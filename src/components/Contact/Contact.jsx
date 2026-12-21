import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub } from "react-icons/fa";

const Contact = () => (
  <section className="contact-section">
    <h2 className="section-title">Contact <span className="underline"></span></h2>
    <div className="contact-cards">
      <a className="contact-card" href="mailto:shuvam2065@gmail.com"><FaEnvelope /><h4>Email</h4><p>shuvam2065@gmail.com</p></a>
      <a className="contact-card" href="tel:+917889000521"><FaPhoneAlt /><h4>Phone</h4><p>+91 78890 00521</p></a>
      <div className="contact-card"><FaMapMarkerAlt /><h4>Location</h4><p>Ludhiana, Punjab, India</p></div>
      <a className="contact-card" href="https://github.com/blackrexd" target="_blank" rel="noopener noreferrer"><FaGithub /><h4>GitHub</h4><p>github.com/blackrexd</p></a>
    </div>
  </section>
);

export default Contact;
