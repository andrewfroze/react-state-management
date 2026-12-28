import { product1, renderWithProviders, setupComponentTests } from '@/test/test-utils.tsx';
import { describe, expect, it } from 'vitest';
import { RatingSection } from '@/shared';
import { screen } from '@testing-library/react';

setupComponentTests();

describe('RatingSection', () => {
  it('renders rating value and review count', () => {
    renderWithProviders(<RatingSection rating={product1.rating} />);

    expect(screen.getByLabelText('Rating: 4.5 out of 5')).toBeInTheDocument();
    expect(screen.getByText('(120)')).toBeInTheDocument();
  });

  it('applies a custom class name', () => {
    const { container } = renderWithProviders(
      <RatingSection rating={product1.rating} className="custom-rating" />,
    );

    expect(container.querySelector('section')).toHaveClass('custom-rating');
  });
});
