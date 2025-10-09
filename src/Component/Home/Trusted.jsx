import React from 'react';

const Trusted = () => {
    return (
        <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-10 flex flex-col items-center justify-center'>
            <div className='text-center'>
                <h2 className='text-white text-4xl font-bold'>
                    Truster By Millions, Build For You
                </h2>
                <div className='flex flex-col md:flex-row gap-6 mt-10'> 
                    {/* 1st */}
                    <div className='px-6'>
                        <h4 className='text-white'>Total Downloads</h4>
                        <h3 className='text-white text-6xl font-bold my-3'>29.6M</h3>
                        <p className='text-white'>21% more than last month</p>
                    </div>

                    {/* 2nd */}
                    <div className='px-6'>
                        <h4 className='text-white'>Total Reviews</h4>
                        <h3 className='text-white text-6xl font-bold my-3'>906K</h3>
                        <p className='text-white'>46% more than last month</p>
                    </div>

                    {/* 3rd */}
                    <div className='px-6'>
                        <h4 className='text-white'>Active Apps</h4>
                        <h3 className='text-white text-6xl font-bold my-3'>132+</h3>
                        <p className='text-white'>31 more will Launch</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Trusted;