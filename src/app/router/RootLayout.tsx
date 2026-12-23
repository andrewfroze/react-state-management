import { Outlet } from 'react-router-dom';
import { LoadingIndicator } from '@/shared';
import { Header } from '@/widgets';

const RootLayout = () => {
  return (
    <>
      <Header />
      <main>
        <LoadingIndicator />
        <Outlet />
      </main>
    </>
  );
};

export default RootLayout;
