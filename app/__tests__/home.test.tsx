import { render, screen } from '@testing-library/react';
import Home from '../page';

describe('Home', () => {
  it('renders course title', () => {
    render(<Home />);
    expect(screen.getByText(/DevOps 전문가 양성 코스/i)).toBeInTheDocument();
  });
});

