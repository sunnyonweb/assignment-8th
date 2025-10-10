import React, { useState, useEffect } from 'react'; 
import { Navigate, useLoaderData } from 'react-router';
import AllApp from './AllApp';
import NoAppsFound from './NoAppsFound';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';

const Apps = () => {
    const appsdata = useLoaderData();
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false); 

    
    const [searchApps, setSearchApps] = useState(appsdata);

    
    useEffect(() => {
        const term = search.trim().toLowerCase();
        
        setLoading(true);
        const timer = setTimeout(() => {
            const filtered = term
                ? appsdata.filter(data => data.title.toLowerCase().includes(term))
                : appsdata;

            setSearchApps(filtered);
            setLoading(false); 
        }, 300); 

        
        return () => clearTimeout(timer);

    }, [search, appsdata]);

    const handleReset = () => {
        setSearch('');
        Navigate('/apps');
    };

    
    if (loading) {
        return (
            <LoadingSpinner></LoadingSpinner>
        );
    }

    return (
        <div className='bg-[#F1F5E8]'>
            <div className='w-11/12 mx-auto pt-20'>
                <div className='text-center'>
                    <h1 className='text-4xl font-bold mb-4'>Our All Application</h1>
                    <p className='text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>
                <div>
                    <div className='flex justify-between items-center mt-10 mb-4'>
                        <h3 className='font-bold text-xl'>({searchApps.length}) Apps Found</h3>
                        {/* Search Bar */}
                        <div>
                            <label className="input">
                                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <path d="m21 21-4.3-4.3"></path>
                                    </g>
                                </svg>
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    type="search"
                                    required
                                    placeholder="Search Apps"
                                />
                            </label>
                        </div>
                    </div>

                    <div className="pb-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {searchApps.length > 0 ? (
                            searchApps.map((data) => <AllApp key={data.id} data={data} />)
                        ) : (
                            <NoAppsFound handleReset={handleReset} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Apps;
