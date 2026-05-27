import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <h2 className="section-title">
        About Me <span className="underline"></span>
      </h2>

      <p className="about-text">
       I have a strong background in web and mobile application development, with hands-on experience in HTML, CSS, TailwindCSS, React.js, Next.js, Node.js, Swift (iOS), and MongoDB. I have worked on multiple real-world and academic projects, including full-stack web applications and iOS apps, demonstrating strong problem-solving, adaptability, and the ability to deliver quality solutions within deadlines.
      </p>

      <p className="about-text">
        I also have a basic understanding of Firebase for backend integration.
        With four years of personal experience in video editing, I focus on
        creating engaging content, especially short-form videos for Instagram
        Reels, with a particular emphasis on automotive-themed content.
        <br />
        <strong>Instagram:</strong><a className="insta-link" href="https://www.instagram.com/codecraftstudio.labs?igsh=YW0zd29veWx3YXVn&utm_source=qr" target="_blank" rel="noopener noreferrer">@codecraftstudio.labs</a>
      </p>
    </section>
  );
};

export default About;