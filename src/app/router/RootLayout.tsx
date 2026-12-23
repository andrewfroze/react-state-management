import { Outlet } from 'react-router-dom';
import { CartSummary } from '@/widgets';
import { LoadingIndicator } from '@/shared';

const RootLayout = () => {
  return (
    <>
      <LoadingIndicator />
      <CartSummary />
      <Outlet />
    </>
  );
};

export default RootLayout;
