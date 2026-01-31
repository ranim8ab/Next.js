import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Portfolio</h1>
      <p className={styles.subtitle}>
        Built with Next.js (manual setup)
      </p>

      <nav>
        <Link href="/about">About</Link> |{' '}
        <Link href="/projects">Projects</Link> |{' '}
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  );
}
