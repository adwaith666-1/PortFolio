import './Projects.css'

const PROJECTS = [
  {
    name: 'SentriLock',
    bullets: [
      'Developed a Human Activity Recognition (HAR) system to detect suspicious activities such as kicking, punching, and break-ins using rule-based activity detection.',
      'Built backend using Django and MySQL for activity data storage and retrieval.',
      'Implemented activity logging, data flow handling, and UI components.',
      'Participated in end-to-end application development and testing.',
    ],
    stack: 'HTML, CSS, JavaScript, Django, MySQL',
  },
  {
    name: 'GrownUps',
    bullets: [
      'Built a full-stack ecommerce platform using Spring Boot, Hibernate/JPA, MySQL, React, and REST APIs.',
      'Developed backend services using MVC architecture, CRUD operations, authentication, and exception handling.',
      'Integrated Razorpay payment gateway for secure online transactions and order processing.',
      'Implemented frontend features including cart management, order management, and admin dashboard.',
    ],
    stack: 'Spring Boot, Hibernate/JPA, MySQL, React, REST APIs, Razorpay',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects__list">
        {PROJECTS.map((project) => (
          <article key={project.name} className="projects__card glass-card">
            <h3 className="projects__name">{project.name}</h3>
            <ul className="projects__bullets">
              {project.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
            <p className="projects__stack">
              <span className="projects__stack-label">Tech Stack:</span> {project.stack}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
