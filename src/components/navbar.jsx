export default function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <h3>Portfolio</h3>
      <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("projects")}>Projects</li>
        <li onClick={() => setPage("contact")}>Contact</li>
      </ul>
    </nav>
  );
}




