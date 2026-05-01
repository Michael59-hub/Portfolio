import styles from './about.module.css'

const skills = [
  { label: 'Node.js', highlight: true },
  { label: 'TypeScript', highlight: true },
  { label: 'PostgreSQL', highlight: true },
  { label: 'REST APIs', highlight: true },
  { label: 'Next.js', highlight: false },
  { label: 'MongoDB', highlight: false },
  { label: 'Prisma ORM', highlight: false },
  { label: 'Paystack', highlight: false },
  { label: 'Express.js', highlight: false },
  { label: 'JWT Auth', highlight: false },
  { label: 'React', highlight: false },
  { label: 'Git & GitHub', highlight: false },
]

const timeline = [
  {
    year: 'Oct 2025 - Dec 2025',
    role: 'Backend Engineer',
    company: 'OunjeFood',
    desc: 'Shipped 30+ API endpoints, payment integrations, and an automated vendor payout system as one of 2 backend engineers.',
  },
  {
    year: 'July 2025 - Sept 2025',
    role: 'QA Intern',
    company: 'Emzor Pharmaceuticals',
    desc: 'Assisted quality control in pharmaceutical manufacturing, building strong analytical and documentation skills in a regulated environment.',
  },
  {
    year: '2023-2026',
    role: 'BSc Pharmacology',
    company: 'Olabisi Onabanjo University',
    desc: 'Relevant coursework: Biochemistry, Biostatistics, Research Methods. Expected graduation 2026.',
  },
]

export default function About() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.label}>About me</p>
        <h1 className={styles.title}>
          Developer by skill,<br />
          <em>scientist</em> by training.
        </h1>
      </div>

      <div className={styles.grid}>
        <div className={styles.bio}>
          <p>
            I&apos;m Michael Okoronkwo — a backend software engineer based in Lagos, Nigeria,
            currently completing a BSc in Pharmacology at Olabisi Onabanjo University.
          </p>
          <p>
            My edge is the intersection of both worlds. I&apos;ve worked in QA at Emzor
            Pharmaceuticals, giving me genuine understanding of how healthcare and pharma
            businesses operate — not just how to write code for them.
          </p>
          <p>
            At OunjeFood, I shipped production-grade features as one of 2 backend engineers —
            building auth systems from scratch, integrating Paystack payments, resolving
            critical infrastructure bugs, and automating vendor payout flows.
          </p>
          <p>
            I&apos;m open to remote freelance projects, contract work, and full-time roles —
            especially in health-tech, biotech, fintech, and consumer tech.
          </p>
        </div>

        <div className={styles.skillsSection}>
          <p className={styles.skillsLabel}>Tech stack</p>
          <div className={styles.skillsGrid}>
            {skills.map(({ label, highlight }) => (
              <div
                key={label}
                className={`${styles.chip} ${highlight ? styles.highlight : ''}`}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.timelineSection}>
        <p className={styles.label}>Experience & education</p>
        <div className={styles.timeline}>
          {timeline.map(({ year, role, company, desc }) => (
            <div key={year} className={styles.timelineItem}>
              <div className={styles.timelineYear}>{year}</div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineRole}>{role}</div>
                <div className={styles.timelineCompany}>{company}</div>
                <p className={styles.timelineDesc}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
