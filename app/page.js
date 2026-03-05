import Link from 'next/link'
import styles from '../styles/home.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>TIC</div>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Tech Innovations Corp</h1>
          <p>Transforming Ideas Into Reality</p>
          <button className={styles.cta}>Get Started</button>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <h2>Why Choose Us?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>Innovation</h3>
            <p>Cutting-edge technology solutions</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Quality</h3>
            <p>High-quality deliverables</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Support</h3>
            <p>24/7 customer support</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2026 Tech Innovations Corp. All rights reserved.</p>
      </footer>
    </main>
  )
}
