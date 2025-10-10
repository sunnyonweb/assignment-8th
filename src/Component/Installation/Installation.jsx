import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../../Hook/useLocalStorage';
import toast from 'react-hot-toast';
import dImg from '../../assets/icon-downloads.png';
import rImg from '../../assets/icon-ratings.png';

const Installation = () => {
  const [installedApps, setInstalledApps] = useLocalStorage('installedApps', []);
  const [sortBy, setSortBy] = useState('default'); // default option
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    // Optional small delay for spinner effect
    const timer = setTimeout(() => {
      let sortedApps = [...installedApps];

      if (sortBy === 'low-high') {
        sortedApps.sort((a, b) => a.size - b.size); // ascending by size
      } else if (sortBy === 'high-low') {
        sortedApps.sort((a, b) => b.size - a.size); // descending by size
      } // default will keep original order

      setApps(sortedApps);
      setLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [installedApps, sortBy]);

  const handleUninstall = (id) => {
    const updatedApps = installedApps.filter(app => app.id !== id);
    setInstalledApps(updatedApps);
    toast.success('App uninstalled successfully!');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#F1F5E8]">
        <span className="loading loading-spinner text-success text-6xl"></span>
      </div>
    );
  }

  return (
    <div className='bg-[#F1F5E8] min-h-screen'>
      <div className='w-11/12 mx-auto pt-16'>
        <div className='text-center pb-10'>
          <h1 className='text-4xl font-bold mb-4'>Your Installed Apps</h1>
          <p className='text-[#627382]'>Explore all trending apps on the market developed by us</p>
        </div>

        <div className='flex justify-between items-center mb-8'>
          <h3 className='font-bold text-lg'>{apps.length} Apps Found</h3>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className='border border-gray-300 rounded-lg p-2 bg-white cursor-pointer'
          >
            <option value="default">Default</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>

        <div className='flex flex-col gap-6'>
          {apps.length === 0 && (
            <p className='text-center text-gray-500'>No apps installed yet.</p>
          )}

          {apps.map(app => (
            <div key={app.id} className='bg-white rounded-2xl shadow-md p-4 flex justify-between items-center'>
              <div className='flex items-center gap-4'>
                <img src={app.image} alt={app.title} className='w-20 h-20 object-cover rounded-xl' />
                <div className='mt-1'>
                  <h3 className='font-bold text-lg'>{app.title}</h3>
                  <div className='flex justify-center items-center gap-4'>
                    <div className='flex items-center justify-center gap-2 text-[#00D390] font-semibold'>
                      <img className='h-4' src={dImg} alt="" />
                      <p>{app.downloads}</p>
                    </div>
                    <div className='flex items-center justify-center gap-2 text-[#FF8811] font-semibold'>
                      <img className='h-4' src={rImg} alt="" />
                      <p>{app.ratingAvg}</p>
                    </div>
                    <p className='text-gray-500 font-semibold'>{app.size} MB</p>
                  </div>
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
