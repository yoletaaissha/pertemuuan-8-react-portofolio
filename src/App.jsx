import { useState } from "react";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import ProjectCard from "./components/projectcard";
import Contact from "./pages/contact";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar setPage={setPage} />

      <main className="page-container">
        {page === "home" ? <Home setPage={setPage} /> : null}
        {page === "projects" ? <ProjectCard /> : null}
        {page === "contact" ? <Contact /> : null}
      </main>
    </>
  );
}










