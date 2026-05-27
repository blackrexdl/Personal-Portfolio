import "./Services.css";
import {
  FaPaintBrush,
  FaCode,
  FaMobileAlt,
  FaVideo,
  FaBrain,
  FaReact
} from "react-icons/fa";

const Services = () => {
  return (
    <section className="services-section">
      <h2 className="section-title">
        What I'm Doing <span className="underline"></span>
      </h2>

      <div className="services-grid">
        <div className="service-card">
          <FaPaintBrush className="service-icon" />
          <h3>Web Design</h3>
          <p>
            I craft aesthetic, responsive, and intuitive web interfaces with seamless functionality.
          </p>
        </div>

        <div className="service-card">
          <FaCode className="service-icon" />
          <h3>Web Development</h3>
          <p>
            High-quality development of sites at the professional level.
          </p>
        </div>

        <div className="service-card">
          <FaMobileAlt className="service-icon" />
          <h3>Mobile Apps</h3>
          <p>
            iOS app development with focus on performance and clean UI. Currently
            learning and building projects.
          </p>
        </div>

        <div className="service-card">
          <FaVideo className="service-icon" />
          <h3>Video Editing</h3>
          <p>
            Creating high-quality reels and posting engaging content on Instagram.
          </p>
        </div>
        <div className="service-card">
          <FaBrain className="service-icon" />
          <h3>AI / MACHINE
          LEARNING</h3>
          <p>
           Exploring AI & Machine Learning to build intelligent, data-driven, and predictive solutions.
          </p>
        </div>
        <div className="service-card">
          <FaReact className="service-icon" />
          <h3>UI / UX</h3>
          <p>
           Designing intuitive UI/UX experiences with modern aesthetics and seamless usability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;