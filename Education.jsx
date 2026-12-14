const education = [
  {
    year: "2023 – 2027",
    title: "B.E. Computer Science and Engineering",
    school: "Park College Of Engineering and Technology",
    desc: "Currently pursuing my undergraduate degree in Computer Science and Engineering, with a strong interest in software development, web technologies, and problem-solving.",
  },
  {
    year: "2021 – 2023",
    title: "Higher Secondary Education",
    school: "Maria Rafols Matriculation Higher Secondary School",
    desc: "Completed Higher Secondary Education with a strong academic foundation and scored 83%.",
  },
  {
    year: "2020 – 2021",
    title: "Secondary Education",
    school: "Maria Rafols Matriculation Higher Secondary School",
    desc: "Completed Secondary Education, building a strong foundation in core academic subjects and scored 100%.",
  },
];

export default function Education() {
  return (
    <section id="Education" className="Education-section">
      <h2>Education</h2>
      <p className="education-subtitle">
        My academic journey and educational background
      </p>
      <div className="education-container">
        {education.map((e) => (
          <div className="education-card" key={e.year}>
            <span className="education-year">{e.year}</span>
            <h3>{e.title}</h3>
            <h4>{e.school}</h4>
            <p>{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}