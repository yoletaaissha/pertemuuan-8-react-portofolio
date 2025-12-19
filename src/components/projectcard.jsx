export default function ProjectCard() {
  return (
    <section className="projects">
      <div className="projects-wrapper">
        <h1>UI / UX PROJECTS</h1>

        <div className="project-grid">
          <div className="project-card">
            <img
              src="https://images.unsplash.com/photo-1587440871875-191322ee64b0"
              alt="Mobile App UI"
            />
            <div className="project-content">
              <h3>Mobile App UI</h3>
              <p>
                Desain antarmuka aplikasi mobile dengan fokus pada kenyamanan
                pengguna dan alur navigasi yang intuitif.
              </p>
            </div>
          </div>

          <div className="project-card">
            <img
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
              alt="Website UI"
            />
            <div className="project-content">
              <h3>Website UI</h3>
              <p>
                Perancangan tampilan website modern dengan konsep hitam putih
                serta hierarki informasi yang jelas.
              </p>
            </div>
          </div>

          <div className="project-card">
            <img
              src="https://images.unsplash.com/photo-1545235617-9465d2a55698"
              alt="Dashboard UI"
            />
            <div className="project-content">
              <h3>Dashboard UI</h3>
              <p>
                Desain dashboard admin untuk menampilkan data secara ringkas,
                rapi, dan mudah dipahami.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



