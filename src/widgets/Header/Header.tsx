import { CartSummary } from '@/widgets';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import { ThemeToggle } from '@/shared';
import { useTheme } from '@/features/theme';

export const Header = () => {
  const { getThemeText, getThemeAsset } = useTheme();

  return (
    <header>
      <div className={styles.brand}>
        <div className={styles.brandHeading}>
          <h1 className={styles.title}>{getThemeText('shopName')}</h1>
        </div>
        <p className={styles.tagline}>{getThemeText('tagline')}</p>
      </div>
      <NavLink className={styles.navLink} to={'/'}>
        Catalog
      </NavLink>
      <div className={styles.controls}>
        <ThemeToggle />
        <CartSummary />
      </div>
      <img
        className={styles.brandMark}
        src={getThemeAsset('brandMark')}
        alt=""
        aria-hidden="true"
      />
    </header>
  );
};
