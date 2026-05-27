import "./Navbar.css";
import avatar from "../../assets/avatar.png"; // add your image here
import {
  FaBirthdayCake,
  FaLaptopCode,
  FaUserGraduate,
  FaTools,
} from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Navbar = () => {
  return (
    <div className="sidebar-container">
      {/* Profile */}
      <div className="profile-card">
        <img src={avatar} alt="profile" className="avatar" />
        <h2>Code Craft Studio Labs</h2>
        <span className="role">Full Stack Software Engineer & UI Architect</span>
      </div>

      {/* Info */}
      <div className="info-list">
        <div className="info-item">
          <RiInstagramFill size ={19} />

          <div>
            <small>Instagram</small>
            <a className="insta-link" href="https://www.instagram.com/codecraftstudio.labs?igsh=YW0zd29veWx3YXVn&utm_source=qr" target="_blank" rel="noopener noreferrer">
              <p>@codcraftstudio.labs</p>
            </a>
          </div>
        </div>

        <div className="info-item">
          <FaBirthdayCake size ={17}/>
          <div>
            <small>Birthday</small>
            <p>7 May, 2004</p>
          </div>
        </div>

        <div className="info-item">
          <FaUserGraduate size ={20}/>
          <div>
            <small>Computer Science Scholar & Developer</small>
            <p>Engineering Modern, Scalable Digital Experiences</p>
          </div>
        </div>

        <div className="info-item">
          <FaTools size={29} />
          <div>
            <small>Technical Expertise</small>
            <p>C++, React.js, Node.js, Express.js, TailwindCSS & MERN Development</p>
          </div>
        </div>

        <div className="info-item">
          <FaLaptopCode size={25} />
          <div>
            <small>Specialization</small>
            <p>Data Structures & Algorithms, Swift iOS Development</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;