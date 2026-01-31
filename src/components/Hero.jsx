import './Hero.css'

const NAME = 'Adwaith'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <p className="hero__greeting hero__reveal">Hi, I'm</p>
        <h1 className="hero__name" aria-label={NAME}>
          <span className="hero__name-letters">
            {NAME.split('').map((letter, i) => (
              <span
                key={i}
                className="hero__name-letter"
                style={{ animationDelay: `${0.4 + i * 0.08}s` }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="hero__tagline hero__reveal hero__reveal--delay">
          Backend & full-stack development with Java, Spring Boot & React
        </p>
        <div className="hero__actions hero__reveal hero__reveal--delay-lg">
          <a href="#projects" className="hero__btn hero__btn--primary">
            View Projects
          </a>
          <a href="#contact" className="hero__btn hero__btn--secondary">
            Get in Touch
          </a>
          <a
            href="https://drive.google.com/file/d/1V_4Vh1_6JTIgo9p0p2Mu1WXd6ZyqgOth/view?usp=drive_link"
            className="hero__btn hero__btn--secondary"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume
          </a>
        </div>
      </div>
      <div className="hero__glow" aria-hidden="true" />
    </section>
  )
}
