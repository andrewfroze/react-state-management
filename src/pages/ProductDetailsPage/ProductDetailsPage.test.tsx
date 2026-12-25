import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { useCartStore } from '@/features/stores/cartStore';
import { product1, renderWithDataRouter, setupComponentTests } from '@/test/test-utils';
import { ProductDetailsPage } from '@/pages';

setupComponentTests();

const renderProductDetailsPage = () => {
  renderWithDataRouter(
    [
      {
        path: '/product/:productId',
        element: <ProductDetailsPage />,
        loader: () => product1,
      },
    ],
    {
      initialEntries: ['/product/1'],
    },
  );
};

describe('ProductDetailsPage', () => {
  it('renders product information', async () => {
    renderProductDetailsPage();

    expect(await screen.findByRole('heading', { name: product1.title })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: product1.title })).toBeInTheDocument();
    expect(screen.getByText(product1.description)).toBeInTheDocument();
    expect(screen.getByText('$29.99')).toBeInTheDocument();
  });

  it('renders product rating', async () => {
    renderProductDetailsPage();

    expect(await screen.findByLabelText('Rating: 4.5 out of 5')).toBeInTheDocument();
    expect(screen.getByText('(120)')).toBeInTheDocument();
  });

  it('adds product to cart when purchase button is clicked', async () => {
    renderProductDetailsPage();

    fireEvent.click(await screen.findByRole('button', { name: 'BUY NOW' }));

    expect(useCartStore.getState().items).toEqual([{ product: product1, quantity: 1 }]);
    expect(screen.getByLabelText('Quantity')).toHaveTextContent('1');
    expect(screen.queryByRole('button', { name: 'BUY NOW' })).not.toBeInTheDocument();
  });

  it('renders quantity counter when product is already in cart', async () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);

    renderProductDetailsPage();

    expect(await screen.findByLabelText('Quantity')).toHaveTextContent('2');
    expect(screen.queryByRole('button', { name: 'BUY NOW' })).not.toBeInTheDocument();
  });
});
