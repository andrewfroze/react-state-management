import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/app/router/RootLayout';
import { CatalogPage, NotFoundPage, ProductDetailsPage, ErrorPage } from '@/pages';

const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      HydrateFallback: () => <RootLayout isLoading={true} />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          errorElement: <ErrorPage />,
          element: <CatalogPage />,
        },
        {
          path: '/product/:productId',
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
