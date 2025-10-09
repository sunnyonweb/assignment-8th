import React from 'react';
import apperror from '../../assets/App-Error.png';

const NoAppsFound = ({ handleReset }) => {
  return (
    <div className="col-span-full w-full h-[80vh] flex flex-col justify-center items-center text-center">
      <img className="mb-4" src={apperror} alt="App Not Found" />
      <h1 className="text-3xl font-bold text-gray-700">OPPS!! APP NOT FOUND</h1>
      <p className="text-gray-500 max-w-md mt-2">
        The App you are requesting is not found on our system. Please try searching for another app.
      </p>
      <button
        onClick={handleReset}
        className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-lg mt-4"
      >
        Go Back
      </button>
    </div>
  );
};

export default NoAppsFound;
