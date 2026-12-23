import { useNavigation } from 'react-router-dom';

export const LoadingIndicator = () => {
  const navigation = useNavigation();

  if (navigation.state === 'idle') {
    return null;
  }

  return <div className="loader">Loading...</div>;
};
