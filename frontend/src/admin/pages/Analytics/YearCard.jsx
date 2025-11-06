import React, { useEffect, useState } from 'react';
import axiosInstance from "../../../config/axiosConfig";
import LeftCard from './LeftCard';
import RightCard from './RightCard';


const YearCard = () => {
  const [analyticsData, setAnalyticsData] = useState({});
  const [isLeftCardLoading, setIsLeftCardLoading] = useState(false);
  const [isRightCardLoading, setIsRightCardLoading] = useState(false);
  const currentYear = new Date().getFullYear();
  const [leftCardYear, setLeftCardYear] = useState(currentYear - 1); // Start with previous year

  const fetchAnalyticsData = () => {
    // Don't set global loading, let individual cards handle their own loading
    axiosInstance.get('/api/analytics/yearly-analytics')
      .then(response => {
        const data = response.data.data.reduce((acc, item) => {
          acc[item.year] = item;
          return acc;
        }, {});
        setAnalyticsData(data);
      })
      .catch(error => {
        console.error('Error fetching yearly analytics:', error);
      })
      .finally(() => {
        // Reset both loading states when data fetch completes
        setIsLeftCardLoading(false);
        setIsRightCardLoading(false);
      });
  };

  const fetchAnalyticsDataForLeftCard = () => {
    setIsLeftCardLoading(true);
    fetchAnalyticsData();
  };

  const fetchAnalyticsDataForRightCard = () => {
    setIsRightCardLoading(true);
    fetchAnalyticsData();
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const handleLeftCardYearChange = (direction) => {
    if (direction === 'prev') {
      setLeftCardYear(prev => Math.max(prev - 1, 2023));
    } else {
      setLeftCardYear(prev => Math.min(prev + 1, currentYear - 1));
    }
  };

  return (
    <div className="mt-5 mb-10">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-7xl mx-auto">
        <div className="p-8">
          <div className="flex flex-wrap justify-center gap-6">
            <LeftCard 
              currentYear={leftCardYear} 
              onYearChange={handleLeftCardYearChange}
              data={analyticsData[leftCardYear]}
              onDataUpdate={fetchAnalyticsDataForLeftCard}
              isLoading={isLeftCardLoading}
            />
            <RightCard 
              currentYear={currentYear} 
              data={analyticsData[currentYear]}
              onDataUpdate={fetchAnalyticsDataForRightCard}
              isLoading={isRightCardLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default YearCard;