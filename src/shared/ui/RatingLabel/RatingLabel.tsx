import styles from './RatingLabel.module.css';

interface RatingProps {
  rate: number;
}

const RatingLabel = ({ rate }: RatingProps) => {
  const maxRating = 5;
  const normalizedRating = Math.min(Math.max(rate, 0), maxRating);
  const percentage = (normalizedRating / maxRating) * 100;

  return (
    <div className={styles.rating} aria-label={`Rating: ${rate} out of ${maxRating}`}>
      <div className={styles.ratingStars}>
        <span className={styles.ratingEmpty}>★★★★★</span>
        <span className={styles.ratingFilled} style={{ width: `${percentage}%` }}>
          ★★★★★
        </span>
      </div>

      <span className={styles.ratingLabel}>{rate.toFixed(1)}</span>
    </div>
  );
};

export { RatingLabel };
