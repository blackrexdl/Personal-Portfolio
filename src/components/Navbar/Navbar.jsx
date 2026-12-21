import "./Navbar.css";
import avatar from "../../assets/avatar.png";
import {
  FaEnvelope,
  FaGithub,
  FaLaptopCode,
  FaLinkedin,
  FaMapMarkerAlt,
  FaTools,
  FaUserGraduate,
} from "react-icons/fa";

const Navbar = () => (
  <div className="sidebar-container">
    <div className="profile-card">
      <img src={avatar} alt="Shubham Sharma" className="avatar" />
      <h2>Shubham Sharma</h2>
      <span className="role">Computer Science Engineering Student</span>
    </div>
    <div className="info-list">
      <div className="info-item">
        <FaEnvelope size={18} />
        <div>
          <small>Email</small>
          <a className="insta-link" href="mailto:shuvam2065@gmail.com">
            <p>shuvam2065@gmail.com</p>
          </a>
        </div>
      </div>
      <div className="info-item">
        <FaMapMarkerAlt size={18} />
        <div>
          <small>Location</small>
          <p>Ludhiana, Punjab, India</p>
        </div>
      </div>
      <div className="info-item">
        <FaLinkedin size={20} />
        <div>
          <small>LinkedIn</small>
          <a
            className="insta-link"
            href="https://www.linkedin.com/in/shubux78"
            target="_blank"
            rel="noopener noreferrer"
          >
            <p>linkedin.com/in/shubux78</p>
          </a>
        </div>
      </div>
      <div className="info-item">
        <FaGithub size={20} />
        <div>
          <small>GitHub</small>
          <a
            className="insta-link"
            href="https://github.com/blackrexd"
            target="_blank"
            rel="noopener noreferrer"
          >
            <p>github.com/blackrexd</p>
          </a>
        </div>
      </div>
      <div className="info-item">
        <FaUserGraduate size={20} />
        <div>
          <small>Education</small>
          <p>B.Tech, Computer Science Engineering</p>
        </div>
      </div>
      <div className="info-item">
        <FaTools size={24} />
        <div>
          <small>Technical Skills</small>
          <p>React.js, TypeScript, Node.js, Express.js & MongoDB</p>
        </div>
      </div>
      <div className="info-item">
        <FaLaptopCode size={23} />
        <div>
          <small>Core Focus</small>
          <p>Node.js/Express APIs, SQL databases, Python & NLP solutions</p>
        </div>
      </div>
    </div>
  </div>
);

export default Navbar;
