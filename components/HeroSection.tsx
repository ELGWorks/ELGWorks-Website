import PaperPlaneScene from './PaperPlaneScene';
import styles from './HeroSection.module.css';

/**
 * Example hero: the 3D scene fills the whole section (grid runs under the text),
 * the plane sits in the right half on desktop and above the text on mobile.
 * Replace the copy with your own.
 */
export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <PaperPlaneScene color="#FF2828" background="#1E1E1E" gridColor="#474747" />
      <div className={styles.copy}>
        <h1 className={styles.title}>Your headline goes here.</h1>
        <p className={styles.lead}>A short supporting line about what you do.</p>
        <a className={styles.cta} href="#contact">Start a project</a>
      </div>
    </section>
  );
}
