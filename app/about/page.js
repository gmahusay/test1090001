import Link from 'next/link'
import styles from '../../styles/page.module.css'

export default function About() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.logo}>TIC</div>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>

      <section className={styles.section}>
        <h1>About Us</h1>
        <p>
          Tech Innovations Corp was founded in 2015 with a mission to provide
          innovative technology solutions to businesses worldwide.
        </p>
        <p>
          Our team of experts is dedicated to delivering high-quality products
          and services that exceed customer expectations.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <h3>500+</h3>
            <p>Clients Served</p>
          </div>
          <div className={styles.stat}>
            <h3>50+</h3>
            <p>Team Members</p>
          </div>
          <div className={styles.stat}>
            <h3>10+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>&copy; 2026 Tech Innovations Corp. All rights reserved.</p>
      </footer>
    </main>
  )
}
