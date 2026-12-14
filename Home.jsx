import pic from "../assets/pic copy.jpeg";

export default function Home() {
  return (
    <section id="Home">
      <div className="intro">
        <div className="photo">
          <img src= {pic} alt="Brijith Luciya" />
        </div>
        <div className="intro-text">
          <h2>Hello, I'm Brijith Luciya</h2>
          <p>
            Computer Science student | Interested in Full-stack Development &
            AI Enthusiast | Aspiring to build creative and user friendly
            applications.
          </p>
        </div>
      </div>
    </section>
  );
}