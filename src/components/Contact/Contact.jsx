import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCode } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-section">
      <h2 className="section-title">
        Contact <span className="underline"></span>
      </h2>

      {/* INFO CARDS */}
      <div className="contact-cards">
        <div className="contact-card">
          <FaEnvelope />
          <h4>Professional Inquiries</h4>
          <p>Available for collaborations, freelance work, and technical discussions.</p>
        </div>

        <div className="contact-card">
          <FaPhoneAlt />
          <h4>Response Time</h4>
          <p>Typically responds within 24–48 hours.</p>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt />
          <h4>Work Preference</h4>
          <p>Open to remote collaborations and digital projects worldwide.</p>
        </div>

        <div className="contact-card">
          <FaCode />
          <h4>Technical Stack</h4>
          <p>Specialized in React.js, Node.js, TailwindCSS, Swift iOS & Modern Web Engineering.</p>
        </div>
      </div>

      {/* FORM */}
      <form className="contact-form">
        <input type="text" placeholder="Enter Your Name" />
        <input type="email" placeholder="Enter Your Email Address" />
        <textarea placeholder="Share Your Project Idea or Message"></textarea>
        <button type="submit">Start a Conversation</button>
      </form>
    </section>
  );
};

export default Contact;