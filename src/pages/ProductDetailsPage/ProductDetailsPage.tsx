import { RatingSection } from '@/shared';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter';
import { useCartStore } from '@/features/stores';
import { useTheme } from '@/features/theme';
import { useProductDetails } from '@/shared';
import { LoadingIndicator } from '@/shared';
import styles from './ProductDetailsPage.module.css';
import { useParams } from 'react-router-dom';

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const productIdNumber = Number(productId);
  const { getThemeText } = useTheme();
  const cartItem = useCartStore((state) =>
    state.items.find((item) => item.product.id === productIdNumber),
  );
  const addItem = useCartStore((state) => state.addItem);
  if (!Number.isInteger(productIdNumber)) {
    throw new TypeError(`Invalid product id: ${productId}`);
  }
  const { data, isPending, isError } = useProductDetails(productIdNumber);
  if (isError) {
    throw new Error(`Failed to fetch product details for id ${productId}.`);
  }
  if (isPending) {
    return <LoadingIndicator />;
  }
  if (data === null) {
    throw new Error(`Failed to fetch product details for id ${productId}.`);
  }
  return (
    <article className={`${styles.productDetailsContainer} weathered-surface`}>
      <div className={styles.productImageFrame}>
        <img className={styles.productImage} src={data.image} alt={data.title} />
      </div>
      <div className={styles.productDetailsInfo}>
        <div className={styles.productDetailsRating}>
          <RatingSection rating={data.rating} />
        </div>
        <div className={styles.productCopy}>
          <h2>{data.title}</h2>
          <p>{data.description}</p>
        </div>
        <div className={styles.purchaseRow}>
          <p className={styles.price}>${data.price.toFixed(2)}</p>
          {cartItem ? (
            <QuantityCounter item={cartItem} disableDecrease={false} />
          ) : (
            <button className={styles.purchaseButton} onClick={() => addItem(data)}>
              {getThemeText('purchaseLabel')}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
