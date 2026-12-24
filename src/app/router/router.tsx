import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/app/router/RootLayout';
import { CatalogPage, NotFoundPage, ProductDetailsPage, ErrorPage } from '@/pages';
import { LoadingIndicator } from '@/shared';
import { productsLoader } from './loaders/productsLoader/productsLoader';
import { productDetailsLoader } from './loaders/productDetailsLoader/productDetailsLoader';

const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      HydrateFallback: () => <LoadingIndicator isLoading={true} />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          loader: productsLoader,
          element: <CatalogPage />,
        },
        {
          path: '/product/:productId',
          loader: productDetailsLoader,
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
