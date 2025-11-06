import graf from "../assets/Analytics/graf.svg";
import rupee from "../assets/Analytics/rupee.svg";
import persion from "../assets/Analytics/persion.svg";
import money from "../assets/Analytics/money.svg";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import axiosInstance from "../../../config/axiosConfig";

const Revenue = ({transactions}) => {
  const [data, setData] = useState([]);
  const [subscribedUsers, setSubscribedUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axiosInstance.get("/api/users/all-users");
        const users = response.data.users;
        // console.log("Fetched users:", users);
        const activeUsers = users.filter(user => user.status === "Active");
        setSubscribedUsers(activeUsers);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
  
    fetchUsers();
  }, []);

  useEffect(() => {
    // Helper function to get year-over-year growth percentage
    const calculateYearOverYearGrowth = (currentYearValue, previousYearValue) => {
      if (previousYearValue === 0) return 100;
      return ((currentYearValue - previousYearValue) / previousYearValue) * 100;
    };

    // Helper function to filter transactions by year
    const getTransactionsByYear = (transactions, year) => {
      return transactions.filter(tx => {
        const txDate = new Date(tx.createdAt || tx.date);
        return txDate.getFullYear() === year;
      });
    };

    // Helper function to get users by year (based on registration/subscription date)
    const getUsersByYear = (users, year) => {
      return users.filter(user => {
        const userDate = new Date(user.createdAt || user.registrationDate);
        return userDate.getFullYear() === year;
      });
    };

     if (transactions.length > 0 && subscribedUsers.length > 0) {
      const currentYear = new Date().getFullYear();
      const previousYear = currentYear - 1;

      // Calculate current year revenue
      const currentYearTransactions = getTransactionsByYear(transactions, currentYear);
      const currentYearRevenue = currentYearTransactions.reduce((sum, tx) => {
        const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
        return sum + amt;
      }, 0);

      // Calculate previous year revenue
      const previousYearTransactions = getTransactionsByYear(transactions, previousYear);
      const previousYearRevenue = previousYearTransactions.reduce((sum, tx) => {
        const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
        return sum + amt;
      }, 0);

      // Calculate total revenue (all time)
      const totalRevenue = transactions.reduce((sum, tx) => {
        const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
        return sum + amt;
      }, 0);

      // Calculate current year users
      const currentYearUsers = getUsersByYear(subscribedUsers, currentYear);
      const previousYearUsers = getUsersByYear(subscribedUsers, previousYear);

      // Calculate current year transactions count
      const currentYearTransactionCount = currentYearTransactions.length;
      const previousYearTransactionCount = previousYearTransactions.length;

      // Calculate year-over-year growth percentages
      const revenueGrowth = calculateYearOverYearGrowth(currentYearRevenue, previousYearRevenue);
      const userGrowth = calculateYearOverYearGrowth(currentYearUsers.length, previousYearUsers.length);
      const transactionGrowth = calculateYearOverYearGrowth(currentYearTransactionCount, previousYearTransactionCount);

      const revenueData = [
        {
          totalRevenue: "₹" + totalRevenue.toLocaleString(),
          yearOverYearGrowth: revenueGrowth,
        },
        {
          SubscribedUsers: subscribedUsers.length,
          yearOverYearGrowth: userGrowth,
        },
        {
          TotalTransactions: transactions.length,
          yearOverYearGrowth: transactionGrowth,
        },
      ];
      setData(revenueData);
    }
  }, [transactions, subscribedUsers])

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-8  ">
      <div className="flex items-center ">
        <div>
          <img src={graf} alt="graf" className="w-[51px] h-[51px] rounded-2xl" />
        </div>
        <div className="pl-1">
          <h1 className="font-semibold text-4xl tracking-tight text-[#214DC1]">
            Revenue Projections & Targets
          </h1>
          <p className="font-regular text-md text-[#646568]">
            Annual revenue forecasting and user growth projections
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="w-[246px] h-[184px] rounded-2xl bg-[#E0FBFF] flex flex-col justify-between p-4 border border-[#cfd3e0] shadow-md shadow-[#e8edf3]">
          <div className="flex justify-between ">
            <div>
              <img src={rupee} alt="graf" className="w-[58px] h-[58px] rounded-2xl" />
            </div>
            <div className={`w-[73px] h-[26px] text-center border rounded-2xl flex justify-center items-center font-semibold gap-1 text-[12px] mt-1.5 ${
              (data[0]?.yearOverYearGrowth || 0) >= 0 
                ? 'border-[#76C199] text-[#00702C]' 
                : 'border-[#BD7779] text-[#700000]'
            }`}>
              {(data[0]?.yearOverYearGrowth || 0) >= 0 ? 
                <TrendingUp size={20} /> : 
                <TrendingDown size={20} />
              }
              <span>{(data[0]?.yearOverYearGrowth || 0) >= 0 ? '+' : ''}{Math.round(data[0]?.yearOverYearGrowth || 0)}%</span>
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-[16px] text-[#4B5563]">Total Revenue</h2>
            <h1 className="font-bold text-[28px]">{data[0]?.totalRevenue}</h1>
          </div>
        </div>
        <div className="w-[246px] h-[184px] rounded-2xl bg-[#F6E8FF] flex flex-col justify-between p-4 border border-[#cfd3e0] shadow-md shadow-[#e8edf3]">
          <div className="flex justify-between ">
            <div>
              <img src={persion} alt="graf" className="w-[58px] h-[58px] rounded-2xl" />
            </div >
             <div className={`w-[73px] h-[26px] text-center border rounded-2xl flex justify-center items-center font-semibold gap-1 text-[12px] mt-1.5 ${
              (data[1]?.yearOverYearGrowth || 0) >= 0 
                ? 'border-[#76C199] text-[#00702C]' 
                : 'border-[#BD7779] text-[#700000]'
            }`}>
              {(data[1]?.yearOverYearGrowth || 0) >= 0 ? 
                <TrendingUp size={20} /> : 
                <TrendingDown size={20} />
              }
              <span>{(data[1]?.yearOverYearGrowth || 0) >= 0 ? '+' : ''}{Math.round(data[1]?.yearOverYearGrowth || 0)}%</span>
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-[16px] text-[#4B5563]">Subscribed Users</h2>
            <h1 className="font-bold text-[28px]">{data[1]?.SubscribedUsers}</h1>
          </div>
        </div>
        <div className="w-[246px] h-[184px] rounded-2xl bg-[#ECFEEC] flex flex-col justify-between p-4 border border-[#cfd3e0] shadow-md shadow-[#e8edf3]">
          <div className="flex justify-between ">
            <div>
              <img src={money} alt="graf" className="w-[58px] h-[58px] rounded-2xl" />
            </div>
             <div className={`w-[73px] h-[26px] text-center border rounded-2xl flex justify-center items-center font-semibold gap-1 text-[12px] mt-1.5 ${
              (data[2]?.yearOverYearGrowth || 0) >= 0 
                ? 'border-[#76C199] text-[#00702C]' 
                : 'border-[#BD7779] text-[#700000]'
            }`}>
              {(data[2]?.yearOverYearGrowth || 0) >= 0 ? 
                <TrendingUp size={20} /> : 
                <TrendingDown size={20} />
              }
              <span>{(data[2]?.yearOverYearGrowth || 0) >= 0 ? '+' : ''}{Math.round(data[2]?.yearOverYearGrowth || 0)}%</span>
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-[16px] text-[#4B5563]">Total Transactions</h2>
            <h1 className="font-bold text-[28px]">{data[2]?.TotalTransactions}</h1>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Revenue;
