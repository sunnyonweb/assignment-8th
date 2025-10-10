import React from 'react';
import playstore from '../../assets/play-store.png'
import appstore from '../../assets/app-store.png'
import hero from '../../assets/hero.png'
import { Link } from 'lucide-react';

const Banner = () => {
    return (
        <div className=''>
            <div className='pt-20 text-center'>
                <h1 className='text-5xl font-bold '>
                    We Build  <br/>
                    <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive </span>
                    Apps
                </h1>
                <p className='mt-4 text-[#627382]'>
                    At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br/> Our goal is to turn your ideas into digital experiences that truly make an impact.
                </p>
                <div className='space-x-3 mt-8'>

                    <a className="btn shadow"
                    href="https://play.google.com/store/games?hl=en"
                    target="_blank"
                    >
                        <img className='h-6 w-auto' src={playstore} alt="" />
                        Google Play
                    </a>

                    <a className="btn shadow"
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    >
                        <img className='h-5 w-auto' src={appstore} alt="" />
                        App Story
                    </a>
                    

                </div>
            </div>
            <div className='mt-10 flex justify-center items-center'>
                <img className='w-auto h-2/3' src={hero} alt="" />
            </div>
        </div>
    );
};

export default Banner;