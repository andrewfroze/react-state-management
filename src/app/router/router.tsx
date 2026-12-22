import { createBrowserRouter } from 'react-router-dom';
import CatalogPage from '@/pages/CatalogPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ProductDetailsPage from '@/pages/ProductDetailsPage';
import productsAPI from '@/shared/api/productsAPI';
import ErrorPage from '@/pages/ErrorPage';
import RootLayout from '@/app/router/RootLayout.tsx';

const productsLoader = async () => {
  const products = await productsAPI.getAllProducts();

  if (!products || products.length === 0) {
    throw new Error('No products found');
  }

  return products;
};

const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          loader: productsLoader,
          element: <CatalogPage />,
        },
        {
          path: '/product/:productId',
          element: <ProductDetailsPage />,
        },
        {
          path: '*',
          element: <NotFoundPage />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL ?? '/',
  },
);

export default router;
