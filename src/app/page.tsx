import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Nikkah Connect</h1>
      <p className={styles.subtitle}>Where Faith Meets Compatibility</p>
      <div className={styles.heroImage}>
        <Image
          src="/landing-theme.png"
          alt="Nikkah Connect"
          width={600}
          height={800}
          priority
          style={{ width: '100%', height: 'auto' }}
        />
      </div>

      <div className={styles.actions}>
        <Link href="/register" className={styles.btnPrimary}>Get Started</Link>
        <Link href="/login" className={styles.btnOutline}>Sign In</Link>
      </div>
    </div>
  );
}
