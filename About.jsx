export default function About() {
  return (
    <section id="About" className="about-section">
      <div className="about-content">
        <span className="about-tag">Get to know me</span>
        <h1>
          About <span className="highlight">Me</span>
        </h1>
        <div className="about-driver"></div>
        <p>
          I'm Brijith Luciya, a Computer Science student passionate about web
          development and building user-friendly digital experiences. With a
          foundation in Python, HTML, CSS, JavaScript, and Data Structures &
          Algorithms, I'm currently deepening my expertise in Full Stack
          Development and Generative AI. I love turning ideas into working
          products — and I'm always looking for the next challenge to learn
          from and grow as a developer.
        </p>
        <div className="resume-wrapper">
          <a
            href="/Luciya_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-button"
          >
            <i className="fa-solid fa-file-pdf"></i> View Resume
          </a>
        </div>
      </div>
    </section>
  );
}