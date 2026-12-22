import type { Product } from '@/shared';

const ProductCard = (product: Product) => {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>${product.price}</p>
    </article>
  );
};

export default ProductCard;
