import { Outlet, useNavigation } from 'react-router-dom';
import { LoadingIndicator } from '@/shared';
import { Header } from '@/widgets';

interface RootLayoutProps {
  isLoading?: boolean;
}

const RootLayout = ({ isLoading }: RootLayoutProps) => {
  const navigation = useNavigation();
  isLoading = isLoading ?? navigation.state !== 'idle';

  return (
    <>
      <Header />
      <main>{isLoading ? <LoadingIndicator isLoading={isLoading} /> : <Outlet />}</main>
    </>
  );
};

export default RootLayout;
