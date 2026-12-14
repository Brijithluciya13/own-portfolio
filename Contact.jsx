import { useState } from "react";

const info = [
  { icon: "fa-solid fa-envelope", label: "Email", text: "brijithluciya@gmail.com" },
  { icon: "fa-solid fa-phone", label: "Ph no:", text: "+918925175570", href: "tel:+918925175570" },
  { icon: "fa-brands fa-linkedin", label: "LinkedIn", text: "https://www.linkedin.com/in/brijith-luciya-8070722a5" },
  { icon: "fa-brands fa-github", label: "GitHub", text: "https://github.com/Brijithluciya13" },
  { icon: "fa-solid fa-location-dot", label: "Location", text: "Coimbatore, Tamil Nadu, India" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // later: EmailJS / backend ku anuppalam
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="Contact" className="contact">
      <div className="contact-section">
        <h2>Contact Me</h2>
        <p className="contact-intro">
          I'd love to hear from you! Feel free to connect with me for
          opportunities, projects or collaborations.
        </p>
        <div className="contact-container">
          <div className="contact-info">
            {info.map((i) => (
              <div className="contact-item" key={i.label}>
                <i className={i.icon}></i>
                <div>
                  <h3>{i.label}</h3>
                  {i.href ? <a href={i.href}>{i.text}</a> : <p>{i.text}</p>}
                </div>
              </div>
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="Your Name"
              value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Your Email"
              value={form.email} onChange={handleChange} required />
            <textarea name="message" placeholder="Your Message"
              value={form.message} onChange={handleChange} required />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}