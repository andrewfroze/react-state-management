import { type Product, productsAPI } from '@/shared';

interface ProductDetailsLoaderProps {
  params: {
    productId: string;
  };
}

export const productDetailsLoader = async ({
  params,
}: ProductDetailsLoaderProps): Promise<Product> => {
  const { productId } = params;

  if (!productId) {
    throw new Error('No product ID provided');
  }

  const id = Number(productId);

  if (Number.isInteger(id) && id < 1) {
    throw new Error('Invalid product ID provided');
  }

  const product = await productsAPI.getProductById(id);

  if (!product) {
    throw new Error('No such product found');
  }

  return product;
};
