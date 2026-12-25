import { renderWithProviders, setupComponentTests } from '@/test/test-utils.tsx';
import { describe, expect, it } from 'vitest';
import { RatingLabel } from '@/shared/ui/RatingLabel/RatingLabel.tsx';
import { screen } from '@testing-library/react';

setupComponentTests();

describe('RatingLabel', () => {
  it('renders rating value with one decimal place', () => {
    renderWithProviders(<RatingLabel rate={4.567} />);

    expect(screen.getByText('4.6')).toBeInTheDocument();
  });

  it('exposes the rating through an accessible label', () => {
    renderWithProviders(<RatingLabel rate={4.5} />);

    expect(screen.getByLabelText('Rating: 4.5 out of 5')).toBeInTheDocument();
  });

  it.each([
    [0, '0%'],
    [2.5, '50%'],
    [5, '100%'],
    [-1, '0%'],
    [6, '100%'],
  ])('normalizes rating %s to star fill width %s', (rate, width) => {
    const { container } = renderWithProviders(<RatingLabel rate={rate} />);

    expect(container.querySelector('span[style]')).toHaveStyle({
      width,
    });
  });
});
