import atomicOrbits from '@/shared/assets/atomic-orbits.svg';
import { useTheme } from '@/features/theme';
import styles from './LoadingIndicator.module.css';

export const LoadingIndicator = () => {
  const { getThemeText } = useTheme();

  return (
    <section className={styles.loader} aria-busy="true" aria-live="polite">
      <div className={styles.atomicLoader} aria-hidden="true">
        <img className={styles.atomicOrbits} src={atomicOrbits} alt="" />
        <span className={styles.atomicCore} />
      </div>
      <div className={styles.terminalLoader} aria-hidden="true">
        <span className={styles.terminalSegment} />
        <span className={styles.terminalSegment} />
        <span className={styles.terminalSegment} />
        <span className={styles.terminalSegment} />
        <span className={styles.terminalSegment} />
      </div>
      <h2>{getThemeText('loadingTitle')}</h2>
      <p>{getThemeText('loadingMessage')}</p>
      <span className={styles.cursor} aria-hidden="true" />
    </section>
  );
};
