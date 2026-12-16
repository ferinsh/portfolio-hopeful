export default function About({ MyIMG }) {
  return (
    <section id="about" className="section about">
      <div className="about-image">
        <div className="about-placeholder">
          <img src={MyIMG} alt="Ferin Sharaf working at a desk" />
        </div>
        <span className="about-image-note">A LITTLE ABOUT ME <span aria-hidden="true">↘</span></span>
      </div>
      <div className="about-content">
        <p className="eyebrow">ABOUT ME</p>
        <h2>I like turning<br /><span>ideas into software.</span></h2>
        <p>I’m a software developer who enjoys turning open-ended problems into practical, well-crafted applications. I care about how a product feels to use and how reliably it works behind the scenes.</p>
        <p>From responsive interfaces to APIs, databases, and machine learning, I like working across the stack and learning by shipping real projects.</p>
        <a href="#contact" className="primary-button">Get in touch <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
