import React from 'react';
import { useLoaderData } from 'react-router';
import dImg from '../../assets/icon-downloads.png';
import rImg from '../../assets/icon-ratings.png';
import lImg from '../../assets/icon-review.png';
import RatingsChart from './RatingsChart';

const TrendingAppDetails = () => {
  const app = useLoaderData(); 

  if (!app) return <p className="text-center mt-20">App not found</p>;

  const { image, title, downloads, ratingAvg, companyName, description, size, reviews, ratings } = app;

  return (
    <div className="bg-[#F1F5E8] py-12 min-h-screen">
      <div className="w-11/12 mx-auto">
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-8">
          {/* App Image */}
          <div className="md:w-2/5 flex justify-center md:justify-start">
            <img
              src={image}
              alt={title}
              className="w-full h-auto md:h-80 object-cover rounded-xl border border-gray-200 shadow-sm"
            />
          </div>

          {/* App Info */}
          <div className="md:w-3/5 flex flex-col justify-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">{title}</h1>
            <p className="text-gray-500 mb-2 text-sm md:text-base border-b-2 border-[#2a2d3020] pb-4">
              Developed By{' '}
              <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                {companyName}
              </span>
            </p>

            <div className="flex flex-wrap gap-8">
              <div className="text-[#001931] text-sm md:text-base">
                <img className="h-10 w-auto my-2" src={dImg} alt="" />
                <p>Downloads</p>
                <h3 className="text-4xl font-bold">{downloads}</h3>
              </div>

              <div className="text-[#001931] text-sm md:text-base">
                <img className="h-10 w-auto my-2" src={rImg} alt="" />
                <p>Average Ratings</p>
                <h3 className="text-4xl font-bold">{ratingAvg}</h3>
              </div>

              <div className="text-[#001931] text-sm md:text-base">
                <img className="h-10 w-auto my-2" src={lImg} alt="" />
                <p>Total Reviews</p>
                <h3 className="text-4xl font-bold">{reviews}</h3>
              </div>
            </div>

            <div>
              <button className="mt-6 bg-[#00D390] text-white font-semibold px-6 py-3 rounded-lg inline-block">
                Install Now (<span>{size}</span>MB)
              </button>
            </div>
          </div>
        </div>

        {/* Ratings Section */}
        <div >
            <div>
                <RatingsChart ratings={ratings}></RatingsChart>
            </div>
        </div>

        {/* Description Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-md p-6 md:p-10">
          <h3 className="text-2xl font-bold">Description</h3>
          <p className="mt-4 text-lg">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default TrendingAppDetails;
