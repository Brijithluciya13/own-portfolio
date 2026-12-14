const links = ["Home", "About", "Skills", "Education", "Contact"];

export default function Navbar() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-links">
          {links.map((l) => (
            <a key={l} href={`#${l}`}>{l}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}