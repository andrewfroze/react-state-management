import { useTheme } from '@/features/theme';
import styles from './ThemeToggle.module.css';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <label className={styles.themeControl} aria-label="Dark theme">
      <input
        title="Switch theme"
        className={styles.themeSwitch}
        type="checkbox"
        role="switch"
        aria-label="Dark theme"
        checked={isDark}
        aria-checked={isDark}
        onChange={toggleTheme}
      />
    </label>
  );
};
