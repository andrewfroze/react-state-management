import { Outlet, useNavigation } from 'react-router-dom';
import { LoadingIndicator } from '@/shared';
import { Header } from '@/widgets';

const RootLayout = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state !== 'idle';

  return (
    <>
      <Header />
      <main>{isLoading ? <LoadingIndicator isLoading={isLoading} /> : <Outlet />}</main>
    </>
  );
};

export default RootLayout;
