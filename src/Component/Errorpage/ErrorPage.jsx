import React from 'react';

const ErrorPage = ({ message }) => {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-black text-center px-4">
      <h1 className="text-6xl font-bold mb-4">Oops!</h1>
      <h2 className="text-2xl font-semibold mb-6">Something went wrong</h2>
      <p className="mb-8">{message || 'The page you are looking for does not exist.'}</p>
      <a
        href="/"
        className="px-6 py-3 bg-fuchsia-900 text-white font-semibold rounded-lg hover:bg-blue-900 transition"
      >
        Go Back Home
      </a>
    </div>
  );
};

export default ErrorPage;
