import "./Portfolio.css";

const projects = [
  {
    title: "Moodpspace - EBCF",
    tech: "AI · ML · NLP",
    image: "/projects/movie.png",
  },
  {
    title: "Elevate Carriers Solution",
    tech: "React · Next.js · Node.js",
    image: "/projects/library.png",
  },
  {
    title: "Work Memory",
    tech: "Swift · Objective-C · iOS",
    image: "/projects/event.png",
  },
  {
    title: "Ui / UX Design Banner ",
    tech: "Linearity-Curve(Editor)  · Macos",
    image: "/projects/flash.png",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <h2 className="section-title">
        Portfolio <span className="underline"></span>
      </h2>

      <div className="portfolio-grid">
        {projects.map((p, i) => (
          <div className="portfolio-card" key={i}>
            <div className="portfolio-image">
              <img src={p.image} alt={p.title} />
            </div>

            <div className="portfolio-content">
              <h3>{p.title}</h3>
              <p>{p.tech}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;