export default function Hero({ ProfileIMG }) {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        {/* <p className="eyebrow"><span className="availability-dot" /> DEVELOPER · KERALA, INDIA</p> */}
        <h1>
          Hi, I’m <span>Ferin</span>
          <br />
          I build things
          <br />
          for the web.
        </h1>
        <p className="hero-description">
          Full-stack developer crafting useful web products, thoughtful interfaces,
          and data-driven tools.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="primary-button">View my work <span aria-hidden="true">↗</span></a>
          <a href="#contact" className="secondary-button">Let’s talk</a>
        </div>
        <a href="#about" className="hero-scroll">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero-image">
        <div className="image-circle">
          <img id="profile_image" src={ProfileIMG} alt="Portrait of Ferin Sharaf" />
        </div>
        <span className="hero-image-caption">DESIGN · CODE · BUILD</span>
      </div>
    </section>
  );
}
