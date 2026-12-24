import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/app/router/RootLayout';
import { CatalogPage, NotFoundPage, ProductDetailsPage, ErrorPage } from '@/pages';
import { productsLoader } from './loaders/productsLoader/productsLoader';
import { productDetailsLoader } from './loaders/productDetailsLoader/productDetailsLoader';

const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      HydrateFallback: () => <RootLayout isLoading={true} />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          loader: productsLoader,
          errorElement: <ErrorPage />,
          element: <CatalogPage />,
        },
        {
          path: '/product/:productId',
          loader: productDetailsLoader,
          errorElement: <ErrorPage />,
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
