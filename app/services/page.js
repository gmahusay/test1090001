import Link from 'next/link'
import styles from '../../styles/page.module.css'

export default function Services() {
  const services = [
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure for modern businesses'
    },
    {
      title: 'Web Development',
      description: 'Custom web applications tailored to your needs'
    },
    {
      title: 'Mobile Apps',
      description: 'iOS and Android applications for all platforms'
    },
    {
      title: 'Consulting',
      description: 'Expert guidance on technology strategy'
    }
  ]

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
        <h1>Our Services</h1>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>&copy; 2026 Tech Innovations Corp. All rights reserved.</p>
      </footer>
    </main>
  )
}
