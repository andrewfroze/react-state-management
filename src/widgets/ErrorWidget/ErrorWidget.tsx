import { NavLink } from 'react-router-dom';
import styles from './ErrorWidget.module.css';

interface ErrorWidgetProps {
  title: string;
  message: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  returnLabel: string;
}

export const ErrorWidget = ({
  title,
  message,
  description,
  imageSrc,
  imageAlt,
  returnLabel,
}: ErrorWidgetProps) => (
  <section className={styles.errorWidget} aria-labelledby="error-widget-title">
    <div className={styles.illustration}>
      <img src={imageSrc} alt={imageAlt} />
    </div>

    <div className={styles.content}>
      <h1 id="error-widget-title">{title}</h1>
      <p className={styles.message}>{message}</p>
      <p>{description}</p>
      <NavLink className={styles.homeLink} to="/">
        {returnLabel}
      </NavLink>
    </div>
  </section>
);
