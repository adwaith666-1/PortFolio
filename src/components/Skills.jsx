import './Skills.css'

const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    items: ['Core Java', 'Python (Basics)'],
  },
  {
    title: 'Front-End',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Back-End',
    items: ['Spring Boot', 'JDBC', 'Hibernate', 'REST APIs'],
  },
  {
    title: 'Databases',
    items: ['MySQL', 'Oracle (SQL, joins, indexing basics)'],
  },
  {
    title: 'Core Concepts',
    items: ['OOP', 'DSA', 'JDBC', 'Collections Framework'],
  },
  {
    title: 'Tools',
    items: ['Eclipse', 'Visual Studio Code', 'Git', 'GitHub'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <div className="skills__grid">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="skills__card glass-card">
            <h3 className="skills__title">{group.title}</h3>
            <ul className="skills__list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
