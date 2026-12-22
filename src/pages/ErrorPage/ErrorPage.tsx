import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

const ErrorPage = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <h2>
        Error: {error.status} {error.statusText}
      </h2>
    );
  }

  if (error instanceof Error) {
    return <h2>Error: {error.message}</h2>;
  }

  return <h2>An unknown error occurred.</h2>;
};

export default ErrorPage;
