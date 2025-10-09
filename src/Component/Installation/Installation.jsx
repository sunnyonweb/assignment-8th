import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../../Hook/useLocalStorage';
import toast from 'react-hot-toast';

const Installation = () => {
  const [installedApps, setInstalledApps] = useLocalStorage('installedApps', []);
  const [sortBy, setSortBy] = useState('default');
  const [apps, setApps] = useState([]);

  useEffect(() => {
    let sortedApps = [...installedApps];

    if (sortBy === 'size') {
      sortedApps.sort((a, b) => a.size - b.size); // ascending by size
    } else if (sortBy === 'name') {
      sortedApps.sort((a, b) => a.title.localeCompare(b.title)); // alphabetical
    }

    setApps(sortedApps);
  }, [installedApps, sortBy]);

  const handleUninstall = (id) => {
    const updatedApps = installedApps.filter(app => app.id !== id);
    setInstalledApps(updatedApps);
    toast.success('App uninstalled successfully!');
  };

  return (
    <div className='bg-[#F1F5E8] min-h-screen'>
      <div className='w-11/12 mx-auto pt-16'>
        <div className='text-center pb-10'>
            <h1 className='text-4xl font-bold mb-4'>Your Install Apps</h1>
            <p className='text-[#627382] '>Explore All Trending Apps on the Market developed by us</p>
        </div>
        {/* Top Section */}
        <div className='flex justify-between items-center mb-8'>
          <h3 className='font-bold text-lg'>{apps.length} Apps Found</h3>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className='border border-gray-300 rounded-lg p-2 bg-white cursor-pointer'
          >
            <option value="default">Sort By</option>
            <option value="size">Size</option>
            <option value="name">Name</option>
          </select>
        </div>

        {/* Installed Apps List */}
        <div className='flex flex-col gap-6'>
          {apps.length === 0 && (
            <p className='text-center text-gray-500'>No apps installed yet.</p>
          )}

          {apps.map(app => (
            <div key={app.id} className='bg-white rounded-2xl shadow-md p-4 flex justify-between items-center'>
              <div className='flex items-center gap-4'>
                <img src={app.image} alt={app.title} className='w-20 h-20 object-cover rounded-xl' />
                <div>
                  <h3 className='font-bold text-lg'>{app.title}</h3>
                  <p className='text-gray-500'>{app.size} MB</p>
                </div>
              </div>

              <button
                onClick={() => handleUninstall(app.id)}
                className='btn mt-2 bg-[#FF4D4D] text-white font-semibold px-6 py-2 rounded-lg'
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
