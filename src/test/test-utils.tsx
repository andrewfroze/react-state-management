import type { PropsWithChildren, ReactElement } from 'react';
import { afterEach, beforeEach } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { type LoaderFunctionArgs, MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@/features/theme';
import { useCartStore } from '@/features/stores/cartStore';
import { type Product } from '@/shared';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export const product1 = {
  id: 1,
  title: 'Test Product',
  price: 29.99,
  description: 'Test product description',
  category: 'electronics',
  image: 'https://example.com/product.jpg',
  rating: { rate: 4.5, count: 120 },
} satisfies Product;

export const product2 = {
  ...product1,
  id: 2,
  title: 'Second Product',
  price: 15.5,
} satisfies Product;

export const resetCartStore = () => {
  useCartStore.setState({ items: [], cartOpen: false });
  useCartStore.persist.clearStorage();
};

export const setupComponentTests = () => {
  beforeEach(() => {
    resetCartStore();
    localStorage.clear();
    document.documentElement.dataset.theme = 'light';
  });

  afterEach(() => {
    cleanup();
    resetCartStore();
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });
};

interface RenderOptions {
  initialEntries?: string[];
  initialTheme?: 'light' | 'dark';
}

export const renderWithProviders = (
  ui: ReactElement,
  { initialEntries = ['/'], initialTheme = 'light' }: RenderOptions = {},
) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
    },
  });

  const Wrapper = ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider initialTheme={initialTheme}>
        <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );

  return render(ui, { wrapper: Wrapper });
};

interface DataRouterOptions {
  initialEntries?: string[];
  initialTheme?: 'light' | 'dark';
}

export const renderWithDataRouter = (
  routes: Parameters<typeof createMemoryRouter>[0],
  { initialEntries = ['/'], initialTheme = 'light' }: DataRouterOptions = {},
) => {
  const router = createMemoryRouter(routes, { initialEntries });

  const Wrapper = ({ children }: PropsWithChildren) => (
    <ThemeProvider initialTheme={initialTheme}>{children}</ThemeProvider>
  );

  return render(<RouterProvider router={router} />, { wrapper: Wrapper });
};

export const createLoaderArgs = (
  params: Record<string, string | undefined>,
): LoaderFunctionArgs => ({
  params,
  request: new Request('http://localhost/product/1'),
  url: new URL('http://localhost/product/1'),
  pattern: '/product/:productId',
  context: undefined,
});
