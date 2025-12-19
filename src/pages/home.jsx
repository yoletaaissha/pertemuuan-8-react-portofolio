import foto from "../assets/etaa.jpg";

export default function Home({ setPage }) {
  return (
    <section className="home">
      <div className="home-text">
        <span className="badge"></span>

        <h1>
          Hello, I'm <br />
          Yoleta Aisha Setyorini
        </h1>

        <p>
          Mahasiswa Sistem Informasi yang fokus pada UI/UX Design dan Web
          Development dengan pendekatan desain modern, bersih, dan berorientasi
          pengguna.
        </p>

        <div className="home-buttons">
          <button
            className="btn-primary"
            onClick={() => setPage("projects")}
          >
            Lihat Project
          </button>

          <button
            className="btn-outline"
            onClick={() => setPage("contact")}
          >
            Contact Me
          </button>
        </div>
      </div>

      <div className="home-image">
        <img src={foto} alt="Yoleta Aisha" />
      </div>
    </section>
  );
}


