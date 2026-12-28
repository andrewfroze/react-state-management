import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { CatalogPage } from '@/pages';
import { product1, product2, renderWithProviders, setupComponentTests } from '@/test/test-utils';
import { productsAPI } from '@/shared/api/productsAPI.ts';

describe('CatalogPage', () => {
  setupComponentTests();

  it('renders products returned by the mocked API', async () => {
    vi.spyOn(productsAPI, 'getAllProducts').mockResolvedValue([product1, product2]);

    renderWithProviders(<CatalogPage />);

    expect(await screen.findByRole('link', { name: product1.title })).toHaveAttribute(
      'href',
      '/product/1',
    );

    expect(screen.getByRole('link', { name: product2.title })).toHaveAttribute(
      'href',
      '/product/2',
    );

    expect(screen.getByText('$29.99')).toBeInTheDocument();
    expect(screen.getByText('$15.50')).toBeInTheDocument();
  });

  it('renders an empty catalog message when the mocked API returns no products', async () => {
    vi.spyOn(productsAPI, 'getAllProducts').mockResolvedValue([]);
    renderWithProviders(<CatalogPage />);

    expect(
      await screen.findByRole('heading', {
        name: 'No products available',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText('There are currently no products to display. Please check back later.'),
    ).toBeInTheDocument();
  });
});
