import { useTheme } from '@/features/theme';
import { ErrorWidget } from '@/widgets';

export const NotFoundPage = () => {
  const { getThemeAsset } = useTheme();

  return (
    <ErrorWidget
      title="Page Not Found"
      message="The page you are looking for does not exist."
      description="Looks like something went wrong in the wasteland. Don't worry, you can always return to safety."
      imageSrc={getThemeAsset('notFoundIllustration')}
      imageAlt="Not Found Illustration"
      returnLabel="Return to Shop"
    />
  );
};
