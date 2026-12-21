import "./Portfolio.css";

const projects = [
  {
    title: "Dispatch UI",
    tech: "React.js · TypeScript · Vite · Tailwind CSS · React Router",
    image: "/projects/movie.png",
    url: "https://elevatecarriersolutions.com",
  },
  {
    title: "Personal Portfolio",
    tech: "React.js · JavaScript · HTML · CSS",
    image: "/projects/library.png",
    url: "https://portfoliohttpsportfolionetlifyapp.netlify.app/",
  },
  {
    title: "Mood Space",
    tech: "Python · NLP · Machine Learning",
    image: "/projects/event.png",
    url: "https://moodspace.onrender.com",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <h2 className="section-title">
        Portfolio <span className="underline"></span>
      </h2>

      <div className="portfolio-grid">
        {projects.map((p) => (
          <a
            className="portfolio-card"
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="portfolio-image">
              <img src={p.image} alt={p.title} />
            </div>

            <div className="portfolio-content">
              <h3>{p.title}</h3>
              <p>{p.tech}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
