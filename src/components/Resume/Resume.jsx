import "./Resume.css";
import { FaBriefcase, FaDownload, FaGraduationCap } from "react-icons/fa";

const Resume = () => (
  <section className="resume-section">
    <div className="resume-heading">
      <div>
        <h2 className="section-title">
          Resume <span className="underline"></span>
        </h2>
        <p className="resume-location">Ludhiana, Punjab, India</p>
      </div>
      <a
        className="resume-download"
        href="/Shubham-Sharma-Resume.pdf"
        download="Shubham-Sharma-Resume.pdf"
        aria-label="Download Shubham Sharma's resume"
      >
        <FaDownload aria-hidden="true" /> Download Resume
      </a>
    </div>
    <div className="resume-grid">
      <div className="resume-block education-block">
        <h3>
          <FaGraduationCap /> Education
        </h3>
        <div className="timeline education-timeline">
          <div className="timeline-item">
            <span>
              2024 – 2027
              <br />
              Pursuing
            </span>
            <div>
              <h4>B.Tech, Computer Science Engineering</h4>
              <p>Chandigarh Group of Colleges, Landran</p>
              <strong>CGPA: 7.5 / 10</strong>
            </div>
          </div>
          <div className="timeline-item">
            <span>2022 – 2024</span>
            <div>
              <h4>Diploma, Computer Science</h4>
              <p>Guru Nanak Dev Polytechnic College, Ludhiana</p>
              <strong>Score: 80.5%</strong>
            </div>
          </div>
          <div className="timeline-item">
            <span>2021 – 2022</span>
            <div>
              <h4>Intermediate (PSEB)</h4>
              <p>Government Senior Secondary School, Barnala</p>
              <strong>Score: 90.2%</strong>
            </div>
          </div>
          <div className="timeline-item">
            <span>2019 – 2020</span>
            <div>
              <h4>High School / Matriculation</h4>
              <p>Jai Happy Model High School, Barnala</p>
              <strong>Score: 100%</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="resume-block experience-block">
        <h3>
          <FaBriefcase /> Experience & Training
        </h3>
        <div className="timeline">
          <div className="timeline-item">
            <span>June – July 2025</span>
            <h4>Backend Integration Intern / Trainee · ThinkNEXT Pvt. Ltd.</h4>
            <p>
              Completed six weeks of backend integration and MongoDB training,
              practicing UI-to-backend data flows, reusable components, hooks,
              and MERN architecture.
            </p>
          </div>
          <div className="timeline-item">
            <span>2025</span>
            <h4>MERN Stack Development Training (Backend Intern)</h4>
            <p>
              ThinkNEXT Technologies Training Certificate · Certificate ID:
              609968
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="skills-section">
      <h3>Technical Skills</h3>
      <div className="skill">
        <span>React.js, TypeScript, JavaScript, HTML5 & CSS3</span>
        <div className="bar">
          <div style={{ width: "90%" }}></div>
        </div>
      </div>
      <div className="skill">
        <span>Node.js, Express.js, REST APIs & MongoDB</span>
        <div className="bar">
          <div style={{ width: "85%" }}></div>
        </div>
      </div>
      <div className="skill">
        <span>Tailwind CSS, React Router, Vite & Responsive Design</span>
        <div className="bar">
          <div style={{ width: "88%" }}></div>
        </div>
      </div>
      <div className="skill">
        <span>Python, C++, Data Structures & Algorithms</span>
        <div className="bar">
          <div style={{ width: "75%" }}></div>
        </div>
      </div>
      <div className="skill">
        <span>Git, GitHub, MySQL, Firebase & Debugging</span>
        <div className="bar">
          <div style={{ width: "78%" }}></div>
        </div>
      </div>
    </div>
    <div className="skills-section">
      <h3>Certifications & Achievements</h3>
      <p className="about-text">
        Frontend Development Training — HAWK-QA <b>(2024) </b>· Cyber Security &
        Digital Forensics <b>(2024)</b> · Ethical Hacking <b>(2023)</b>{" "}
        Participant · Smart India Hackathon 2024 · Web Developer, Tech Amigo
        Club <b>(2024)</b> · Swift-X-Pro Technical Workshop Participant
      </p>
    </div>
  </section>
);

export default Resume;
