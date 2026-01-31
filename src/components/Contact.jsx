import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Get in Touch</h2>
      <div className="contact__card glass-card">
        <p className="contact__text">
          Open to Software Engineer roles and collaboration. Reach out via LinkedIn or email.
        </p>
        <div className="contact__links">
          <a
            href="https://www.linkedin.com/in/adwaithsn/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__link"
          >
            LinkedIn
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=adwaithsn088@gmail.com"
            className="contact__link"
          >
            Email
          </a>
          <a
            href="https://github.com/adwaith666-1"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__link"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
