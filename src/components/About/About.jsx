import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <h2 className="section-title">
        About Me <span className="underline"></span>
      </h2>

      <p className="about-text">
        Computer Science Engineering undergraduate (B.Tech '27) specializing in
        full-stack web architecture with React.js, TypeScript, Node.js, and
        Express.js. Proven ability to design modular component systems, build
        RESTful APIs, and integrate relational (MySQL/SQL) and NoSQL (MongoDB)
        databases. Experienced in translating product requirements into
        type-safe, responsive interfaces and Python-based NLP workflows.
      </p>

      <p className="about-text">
        My project work includes Node.js, Express.js, MongoDB, Tailwind CSS,
        Firebase, and SQL fundamentals. I enjoy turning requirements into clear,
        maintainable interfaces and reliable integrations.
      </p>

      <div className="profile-links" aria-label="Professional links">
        <a
          href="https://www.linkedin.com/in/shubux78"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/blackrexd"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://personal-portfolio-vert-zeta-58.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Live portfolio
        </a>
      </div>
    </section>
  );
};

export default About;
