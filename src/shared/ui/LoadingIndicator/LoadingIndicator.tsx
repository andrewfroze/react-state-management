import atomicOrbits from '@/shared/assets/atomic-orbits.svg';
import { useTheme } from '@/features/theme';
import styles from './LoadingIndicator.module.css';

interface LoadingIndicatorProps {
  isLoading: boolean;
}

export const LoadingIndicator = ({ isLoading }: LoadingIndicatorProps) => {
  const { getThemeText } = useTheme();

  if (!isLoading) {
    return null;
  }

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
