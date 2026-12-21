import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <h2 className="section-title">
        About Me <span className="underline"></span>
      </h2>

      <p className="about-text">
        I’m Shubham Sharma, a Computer Science Engineering student with practical
        experience building responsive web interfaces in React.js and TypeScript.
        I work with reusable components, client-side routing, and REST API
        integration, and I’m continuing to grow as a full-stack developer.
      </p>

      <p className="about-text">
        My project work includes Node.js, Express.js, MongoDB, Tailwind CSS,
        Firebase, and SQL fundamentals. I enjoy turning requirements into clear,
        maintainable interfaces and reliable integrations.
      </p>

      <div className="profile-links" aria-label="Professional links">
        <a href="https://www.linkedin.com/in/shubux78" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/blackrexd" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://personal-portfolio-vert-zeta-58.vercel.app" target="_blank" rel="noopener noreferrer">Live portfolio</a>
      </div>
    </section>
  );
};

export default About;
