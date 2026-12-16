const projects = [
  {
    number: "01",
    title: "Stock Watcher",
    description: "A stock portfolio tracker with watchlists, portfolio management, JWT authentication, and live price updates powered by Finnhub.",
    technologies: "React · Django REST Framework · PostgreSQL · Docker",
    github: "https://github.com/ferinsh/Favorite-stocks-watcher",
    livedemo: "#",
  },
  {
    number: "02",
    title: "Energy Demand Forecasting",
    description: "A machine learning project for predicting household electricity consumption using engineered time-series features and exploring solar microgrid scenarios.",
    technologies: "Python · XGBoost · Pandas · Time series",
    github: "https://github.com/ferinsh/sfRP",
    livedemo: "#",
  },
  {
    number: "03",
    title: "Journalist Outreach Copilot",
    description: "An AI-powered PR research tool that matches campaigns with relevant journalists using transparent candidate scoring and research workflows.",
    technologies: "Python · Streamlit · Scikit-learn · NLP",
    github: "https://github.com/ferinsh/journalist-outreach-copilot",
    livedemo: "https://joc-frontend.onrender.com/",
  },
  {
    number: "04",
    title: "Traffic Intelligence",
    description: "An AI-powered traffic intelligence system that uses computer vision to detect, track, and count vehicles, analyze traffic flow, and classify congestion levels automatically. Built with YOLO26, ByteTrack, SegFormer, FastAPI, and Supabase, with a web-based dashboard planned for real-time traffic monitoring and multi-camera management.",
    technologies: "YOLO26 · ByteTrack · SegFormer · FastAPI · Supabase",
    github: "https://github.com/ferinsh/traffic_intelligence",
    livedemo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>Things I’ve <span>built.</span></h2>
      </div>
      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.technologies}</small>
              <div className="project-links">
                {project.livedemo !== "#" && <a href={project.livedemo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
                {project.github !== "#" && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
              </div>
            </div>
            <div className={`project-preview project-preview-${project.number}`} aria-hidden="true">
              <span className="preview-index">PROJECT / {project.number}</span>
              <span className="preview-title">{project.title}</span>
              <span className="preview-mark">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
