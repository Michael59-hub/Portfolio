import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.hero}>
      <div className={styles.tag}>Available for work</div>

      <h1 className={styles.headline}>
        Backend Engineer<br />
        who speaks <em>pharma</em>.
      </h1>

      <p className={styles.sub}>
        I build robust APIs, payment systems, and management tools — with a rare edge:
        a background in pharmaceutical science. Based in Nigeria, open to remote.
      </p>

      <div className={styles.actions}>
        <Link href="/projects" className={styles.btnPrimary}>
          See my work
        </Link>
        <Link href="/contact" className={styles.btnGhost}>
          Get in touch
        </Link>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span>30+</span>
          <p>API endpoints shipped</p>
        </div>
        <div className={styles.stat}>
          <span>2 yrs</span>
          <p>hands-on experience</p>
        </div>
        <div className={styles.stat}>
          <span>QA</span>
          <p>pharma background</p>
        </div>
      </div>
    </div>
  )
}
