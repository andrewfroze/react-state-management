import { CartSummary } from '@/widgets';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export const Header = () => {
  return (
    <header>
      <NavLink className={styles.navLink} to={'/'}>
        Catalog
      </NavLink>
      <CartSummary />
    </header>
  );
};
