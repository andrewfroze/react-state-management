import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithDataRouter, setupComponentTests } from '@/test/test-utils';
import { NotFoundPage } from '@/pages';

setupComponentTests();

const renderNotFoundPage = () => {
  renderWithDataRouter(
    [
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
    {
      initialEntries: ['/unknown-page'],
    },
  );
};

describe('NotFoundPage', () => {
  it('renders the not found message', async () => {
    renderNotFoundPage();

    expect(await screen.findByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument();
    expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument();
  });

  it('renders the not found illustration', async () => {
    renderNotFoundPage();

    expect(await screen.findByRole('img', { name: 'Not Found Illustration' })).toBeInTheDocument();
  });

  it('renders a link to the shop', async () => {
    renderNotFoundPage();

    expect(await screen.findByRole('link', { name: 'Return to Shop' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
