import "./Resume.css";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

const Resume = () => {
  return (
    <section className="resume-section">
      <h2 className="section-title">
        Resume <span className="underline"></span>
      </h2>

      <div className="resume-grid">
        {/* EDUCATION */}
        <div className="resume-block">
          <h3>
            <FaGraduationCap /> Education
          </h3>

          <div className="timeline">
            <div className="timeline-item">
              <span>2023 – Present</span>
              <h4>Bachelor of Computer Science</h4>
              <p>Focused on Software Engineering, Web Technologies & Problem Solving.</p>
            </div>

            <div className="timeline-item">
              <span>Continuous Learning</span>
              <h4>Self-Guided Technical Development</h4>
              <p>Actively exploring Full Stack Development, Swift iOS, AI/ML, and UI Engineering.</p>
            </div>
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="resume-block">
          <h3>
            <FaBriefcase /> Experience
          </h3>

          <div className="timeline">
            <div className="timeline-item">
              <span>2025 – Present</span>
              <h4>Full Stack Web Developer</h4>
              <p>Designing scalable, responsive, and visually engaging web experiences using modern technologies.</p>
            </div>

            <div className="timeline-item">
              <span>Project-Based Experience</span>
              <h4>Independent Software Projects</h4>
              <p>Built real-world web applications, UI systems, and interactive digital products focused on performance and usability.</p>
            </div>
          </div>
        </div>
      </div>

      {/* SKILLS */}
      <div className="skills-section">
        <h3>Skills</h3>

        <div className="skill">
          <span>React.js / Frontend Engineering</span>
          <div className="bar">
            <div style={{ width: "90%" }}></div>
          </div>
        </div>

        <div className="skill">
          <span>Node.js / Express.js</span>
          <div className="bar">
            <div style={{ width: "85%" }}></div>
          </div>
        </div>

        <div className="skill">
          <span>TailwindCSS / UI Development</span>
          <div className="bar">
            <div style={{ width: "92%" }}></div>
          </div>
        </div>

        <div className="skill">
          <span>Swift iOS Development</span>
          <div className="bar">
            <div style={{ width: "72%" }}></div>
          </div>
        </div>

        <div className="skill">
          <span>AI / Machine Learning Fundamentals</span>
          <div className="bar">
            <div style={{ width: "68%" }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;