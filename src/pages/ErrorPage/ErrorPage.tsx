import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { useTheme } from '@/features/theme';
import { ErrorWidget } from '@/widgets';

const getErrorMessage = (error: unknown): string => {
  if (isRouteErrorResponse(error)) {
    return `Error: ${error.status} ${error.statusText}`;
  }

  if (error instanceof Error) {
    return `Error: ${error.message}`;
  }

  return 'An unknown error occurred.';
};

export const ErrorPage = () => {
  const error = useRouteError();
  const { getThemeAsset } = useTheme();

  return (
    <ErrorWidget
      title="Something went wrong!"
      message={getErrorMessage(error)}
      description="Looks like something went wrong in the wasteland. Don't worry, you can always return to safety."
      imageSrc={getThemeAsset('errorIllustration')}
      imageAlt=""
      returnLabel="Return to Shop"
    />
  );
};
