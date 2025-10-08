import React from 'react';
import Banner from './Banner';
import Trusted from './Trusted';
import TrendingApp from './TrendingApp';
import { useLoaderData } from 'react-router';

const Home = () => {

    const trendingData = useLoaderData();
    

    return (
        <div className='bg-[#f5f5f5]'>
            <div className='w-11/12 mx-auto'>
                <Banner></Banner>
            </div>
            <Trusted></Trusted>
            <TrendingApp trendingData={trendingData}></TrendingApp>
        </div>
    );
};

export default Home;