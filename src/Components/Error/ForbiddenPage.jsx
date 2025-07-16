import React from 'react';
import { Link, useNavigate } from 'react-router';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import PageTitle from '../Common/PageTitle';

const ForbiddenPage = () => {
  const navigate = useNavigate();
  <PageTitle title="Access Denied" />;
  return (
    <>
      <PageTitle title="Access Denied" />
      <div className="flex min-h-screen flex-col items-center justify-center bg-base-200 p-4 text-center">
        <div className="max-w-md">
          <ShieldAlert className="mx-auto h-24 w-24 text-red-500" />
          <h1 className="mt-6 text-6xl font-extrabold text-gray-800">403</h1>
          <p className="mt-4 text-2xl font-semibold text-gray-700">
            Access Denied
          </p>
          <p className="mt-2 text-gray-500">
            You do not have the necessary permissions to view this page. Please
            contact an administrator if you believe this is an error.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="btn mt-8 border-none bg-lime-500 text-white btn-primary hover:bg-lime-600"
          >
            <ArrowLeft className="mr-2" />
            Go Back
          </button>
        </div>
      </div>
    </>
  );
};

export default ForbiddenPage;
