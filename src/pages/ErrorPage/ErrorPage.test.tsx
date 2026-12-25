import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithDataRouter, setupComponentTests } from '@/test/test-utils';
import { ErrorPage } from '@/pages';

setupComponentTests();

const renderErrorPage = (loader: () => Promise<never>) => {
  renderWithDataRouter(
    [
      {
        path: '/error',
        loader,
        element: <div>Page content</div>,
        errorElement: <ErrorPage />,
      },
    ],
    {
      initialEntries: ['/error'],
    },
  );
};

describe('ErrorPage', () => {
  it('renders a regular error message', async () => {
    renderErrorPage(() => {
      throw new Error('Something failed');
    });

    expect(
      await screen.findByRole('heading', { name: 'Something went wrong!' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Error: Something failed')).toBeInTheDocument();
    expect(screen.getByText(/return to safety/iu)).toBeInTheDocument();
  });

  it('renders a route error response', async () => {
    renderErrorPage(() => {
      throw new Response(null, {
        status: 404,
        statusText: 'Not Found',
      });
    });

    expect(await screen.findByText('Error: 404 Not Found')).toBeInTheDocument();
  });

  it('renders a link to the shop', async () => {
    renderErrorPage(() => {
      throw new Error('Something failed');
    });

    expect(await screen.findByRole('link', { name: 'Return to Shop' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
