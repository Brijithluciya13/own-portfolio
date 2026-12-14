const skills = [
  { icon: "fa-brands fa-html5", name: "HTML", desc: "Semantic and structured web pages" },
  { icon: "fa-brands fa-css3-alt", name: "CSS", desc: "Responsive and elegant web designs" },
  { icon: "fa-brands fa-js", name: "JavaScript", desc: "Interactive and dynamic web experiences" },
  { icon: "fa-brands fa-python", name: "Python", desc: "Programming and problem solving" },
];

export default function Skills() {
  return (
    <section id="Skills" className="skills-section">
      <div className="skills-content">
        <h1>My Skills</h1>
        <p className="skills-intro">
          Technologies and tools I use to turn ideas into practical digital
          experiences.
        </p>
        <div className="skills-container">
          {skills.map((s) => (
            <div className="skill-card" key={s.name}>
              <i className={s.icon}></i>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}