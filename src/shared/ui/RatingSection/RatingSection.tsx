import { type Rating } from '@/shared';
import { RatingLabel } from '@/shared/ui/RatingLabel';

import styles from './RatingSection.module.css';

interface RatingSectionProps {
  rating: Rating;
  className?: string;
}

export const RatingSection = ({ rating, className }: RatingSectionProps) => {
  return (
    <section className={`${styles.ratingSection} ${className ?? ''}`}>
      <RatingLabel rate={rating.rate} />
      <label>({rating.count})</label>
    </section>
  );
};
