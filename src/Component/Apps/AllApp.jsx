import React from 'react';
import download from '../../assets/icon-downloads.png'
import star from '../../assets/icon-ratings.png'
import { Link } from 'react-router';

const AllApp = ({data}) => {

    const {image, title, downloads, ratingAvg} = data ;

    return (
        <div >
            <div>
                <Link to={`/apps/${data.id}`}>
                    <div className=' shadow-2xl bg-white p-5 rounded-lg hover:scale-105 transition ease-in-out'>
                        <img className='h-56 w-full object-cover rounded-lg' src={image} alt="" />

                        <h3 className='text-2xl font-semibold mt-4 '>{title}</h3>

                        <div className='flex justify-between items-center mt-4'>

                            <div className='flex items-center justify-center gap-2 bg-[#F1F5E8] px-3 py-1 rounded-md text-[#00D390] font-semibold'>
                            
                                    <img className='h-4' src={download} alt="" />
                                    <p>{downloads}</p>
                                
                            </div>

                            <div className='flex items-center justify-center bg-[#FFF0E1] px-3 py-1 rounded-md gap-2 text-[#FF8811] font-semibold'>
                            
                                    <img className='h-4' src={star} alt="" />
                                    <p>{ratingAvg}</p>
                                
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default AllApp;