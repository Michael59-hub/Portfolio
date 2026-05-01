import styles from './projects.module.css'

const projects = [
  {
    title: 'OunjeFood — Food-tech Platform',
    description:
      'Designed and shipped 30+ RESTful API endpoints as one of 2 backend engineers on a 7-person team. Built JWT auth from scratch, menu management, order processing, Paystack payment integration, and an automated daily vendor payout system that eliminated a manual process. Also diagnosed a critical OTP delivery failure caused by a firewall misconfiguration.',
    tags: ['Node.js', 'Express.js', 'JWT', 'Paystack', 'Cloudinary', 'MongoDB'],
    github: null,
    live: null,
    featured: true,
    type: 'Work project',
  },
  {
    title: 'Buoyant — E-Commerce Platform',
    description:
      'Full-stack e-commerce web application built from scratch with Next.js App Router. Handles database schema design, server-side rendering, product management, and a seeding script to populate the database programmatically. Demonstrates strong backend architecture: data modelling, ORM integration, and API routes.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'ESLint'],
    github: 'https://github.com/Michael59-hub/Buoyant',
    live: null,
    featured: false,
    type: 'Personal project',
  },
  {
    title: 'Travel & Relaxation — Booking App',
    description:
      'Travel booking application enabling users to browse destinations and manage trip reservations through a React frontend. Built RESTful API endpoints with Node.js/Express to handle booking logic and data flow between client and server.',
    tags: ['React', 'Node.js', 'Express.js', 'REST API', 'JavaScript'],
    github: 'https://github.com/Michael59-hub/Travel-andRelaxation',
    live: null,
    featured: false,
    type: 'Personal project',
  },
]

export default function Projects() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.label}>Projects</p>
        <h1 className={styles.title}>Things I&apos;ve built.</h1>
        <p className={styles.subtitle}>
          A selection of work — from production startup features to personal builds.
        </p>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <div
            key={project.title}
            className={`${styles.card} ${project.featured ? styles.featured : ''}`}
          >
            <div className={styles.cardTop}>
              <div>
                <span className={styles.type}>{project.type}</span>
                {project.featured && (
                  <span className={styles.featuredBadge}>Featured</span>
                )}
              </div>
              <div className={styles.cardLinks}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </div>

            <h2 className={styles.cardTitle}>{project.title}</h2>
            <p className={styles.cardDesc}>{project.description}</p>

            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
