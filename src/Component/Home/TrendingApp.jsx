import React from 'react';
import { Link } from 'react-router';
import Tdata from './Tdata';

const TrendingApp = ({trendingData}) => {
    return (
        <div>
            <div className='w-11/12 mx-auto'>

                <div className='pt-20 text-center'>
                    <h2 className='text-5xl text-black font-bold'>
                        Trending Apps
                    </h2>
                    <p className='text-[#627382] mt-4'>
                        Explore All Trending Apps on the Market developed by us
                    </p>
                </div>

                <div className='mt-10 pb-20'>

                    {/* Data Section */}
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                        {
                            trendingData.map(app => <Tdata key={app.id} app={app}></Tdata>)
                        }
                    </div>

                    {/* Button Section */}
                    <div className='mt-10 flex items-center justify-center'>

                        <Link to={'/apps'} className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-lg'>Show All</Link>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default TrendingApp;