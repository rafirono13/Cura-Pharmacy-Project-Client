import React from 'react';
import { Link, useRouteError } from 'react-router';
import { Home, AlertTriangle } from 'lucide-react';
import PageTitle from '../Common/PageTitle';

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);
  <PageTitle title="Page Not Found" />;
  return (
    <>
      <PageTitle title="Page Not Found" />
      <div className="flex min-h-screen flex-col items-center justify-center bg-base-200 p-4 text-center">
        <div className="max-w-md">
          <AlertTriangle className="mx-auto h-24 w-24 text-yellow-400" />
          <h1 className="mt-6 text-6xl font-extrabold text-gray-800">404</h1>
          <p className="mt-4 text-2xl font-semibold text-gray-700">
            Page Not Found
          </p>
          <p className="mt-2 text-gray-500">
            Oops! The page you're looking for doesn't seem to exist. It might
            have been moved or deleted.
          </p>
          <p className="mt-2 text-sm text-gray-400">
            <i>{error.statusText || error.message}</i>
          </p>
          <Link
            to="/"
            className="btn mt-8 border-none bg-lime-500 text-white btn-primary hover:bg-lime-600"
          >
            <Home className="mr-2" />
            Go Back Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;
