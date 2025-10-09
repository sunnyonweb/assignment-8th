import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList, ResponsiveContainer } from 'recharts';

const RatingsChart = ({ ratings }) => {
  return (
    <div className="mt-12 bg-white rounded-2xl shadow-md p-4 md:p-8">
      <h3 className="text-2xl font-bold mb-4">Ratings</h3>
      
      {/* Container responsive */}
      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={ratings}
            margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={70} />
            <Tooltip formatter={(value) => new Intl.NumberFormat().format(value)} />
            <Bar dataKey="count" fill="#632EE3" radius={[4, 4, 4, 4]}>
              <LabelList dataKey="count" position="right" formatter={(value) => new Intl.NumberFormat().format(value)} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RatingsChart;
