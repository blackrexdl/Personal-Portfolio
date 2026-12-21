import "./Resume.css";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const Resume = () => (
  <section className="resume-section">
    <h2 className="section-title">Resume <span className="underline"></span></h2>
    <div className="resume-grid">
      <div className="resume-block">
        <h3><FaGraduationCap /> Education</h3>
        <div className="timeline">
          <div className="timeline-item"><span>2024 – 2027</span><h4>B.Tech, Computer Science Engineering</h4><p>Chandigarh Group of Colleges, Landran · CGPA: 7.5</p></div>
          <div className="timeline-item"><span>2022 – 2024</span><h4>Diploma, Computer Science</h4><p>Guru Nanak Dev Polytechnic College, Ludhiana · 80.5%</p></div>
          <div className="timeline-item"><span>2021 – 2022</span><h4>Intermediate (PSEB)</h4><p>Government Senior Secondary School, Barnala · 90.2%</p></div>
          <div className="timeline-item"><span>2019 – 2020</span><h4>Matriculation</h4><p>Jai Happy Model High School, Barnala · 100%</p></div>
        </div>
      </div>
      <div className="resume-block">
        <h3><FaBriefcase /> Experience & Training</h3>
        <div className="timeline">
          <div className="timeline-item"><span>June – July 2025</span><h4>Backend Integration Intern / Trainee · ThinkNEXT Pvt. Ltd.</h4><p>Completed six weeks of backend integration and MongoDB training, practicing UI-to-backend data flows, reusable components, hooks, and MERN architecture.</p></div>
          <div className="timeline-item"><span>2025</span><h4>MERN Stack Development Training</h4><p>ThinkNEXT training certificate · Certificate ID: 609968</p></div>
        </div>
      </div>
    </div>
    <div className="skills-section">
      <h3>Technical Skills</h3>
      <div className="skill"><span>React.js, TypeScript, JavaScript, HTML5 & CSS3</span><div className="bar"><div style={{ width: "90%" }}></div></div></div>
      <div className="skill"><span>Node.js, Express.js, REST APIs & MongoDB</span><div className="bar"><div style={{ width: "85%" }}></div></div></div>
      <div className="skill"><span>Tailwind CSS, React Router, Vite & Responsive Design</span><div className="bar"><div style={{ width: "88%" }}></div></div></div>
      <div className="skill"><span>Python, C++, Data Structures & Algorithms</span><div className="bar"><div style={{ width: "75%" }}></div></div></div>
      <div className="skill"><span>Git, GitHub, MySQL, Firebase & Debugging</span><div className="bar"><div style={{ width: "78%" }}></div></div></div>
    </div>
    <div className="skills-section">
      <h3>Certifications & Achievements</h3>
      <p className="about-text">Frontend Development Training — HAWK-QA (2024) · Cyber Security & Digital Forensics (2024) · Ethical Hacking (2023) Participant · Smart India Hackathon 2024 · Web Developer, Tech Amigo Club (2024) · Swift-X-Pro Technical Workshop Participant</p>
    </div>
  </section>
);

export default Resume;
