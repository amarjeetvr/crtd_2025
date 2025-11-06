import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import tabler_clock from "../../assets/Dashboard/tabler_clock.svg";
import clock_down from "../../assets/Dashboard/tabler_clock-down.svg";
import simple from "../../assets/Dashboard/simple-icons_levelsdotfyi.svg";
import carbon from "../../assets/Dashboard/carbon_skill-level.svg";
import { userManagementAPI } from "../../../services/userManagementAPI";

const COLORS = ["#3B82F6", "#EC4899"];

const getCurrentISTDate = () => {
  const now = new Date();
  // Convert to IST by adding the difference between UTC and IST
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (5.5 * 60 * 60 * 1000));
};

export default function Dashboard() {
  const [userDistributionData, setUserDistributionData] = useState([
    { name: "Registered", value: 0 },
    { name: "Non-Registered", value: 0 },
  ]);
  const [dailyActiveUsersData, setDailyActiveUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch both user distribution and daily active users data
        const [statsResponse, dailyUsersResponse] = await Promise.all([
          userManagementAPI.getStatsWithComparison(),
          userManagementAPI.getDailyRegisteredUsers()
        ]);
        
        // Update user distribution data
        const stats = statsResponse.data.stats;
        setUserDistributionData([
          { name: "Registered", value: stats.registeredUsers },
          { name: "Non-Registered", value: stats.nonRegisteredUsers },
        ]);
        
        // Update daily active users data
        if (dailyUsersResponse.data.success) {
          const fixedData = dailyUsersResponse.data.data.map(item => {
            const date = new Date(item.date);
            // console.log("Original Date:", date);
            date.setDate(date.getDate()); // Add one day to fix the offset
            // console.log("Fixed Date:", date.toISOString().split('T')[0]);
            return {
              ...item,
              date: date.toISOString().split('T')[0] // Format as YYYY-MM-DD
            };
          });
          setDailyActiveUsersData(fixedData);
        }
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data");
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate percentage for registered users
  const totalUsers = userDistributionData.reduce(
    (sum, item) => sum + item.value,
    0
  );
  const registeredPercentage = totalUsers > 0 
    ? Math.round((userDistributionData[0].value / totalUsers) * 100)
    : 0;

  // Calculate max value for YAxis domain
  const maxUsers = dailyActiveUsersData.length > 0 
    ? Math.max(...dailyActiveUsersData.map(item => item.users)) * 1.2 
    : 3600;

  if (loading) {
    return (
      <section className="pt-4 mx-5 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Loading placeholders */}
          <div className="bg-blue-50 rounded-lg shadow-md border border-gray-200 p-4 h-full animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
            <div className="h-40 bg-gray-300 rounded mb-4"></div>
          </div>
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 h-full animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
            <div className="h-40 bg-gray-300 rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-4 mx-6 bg-white">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Daily Active Users Chart */}
        <div className="w-full lg:w-[55%] bg-blue-50 rounded-lg border border-gray-200 p-4" style={{ boxShadow: '0px 2px 10.2px -1px #00000040' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#265BE1] rounded-xl ">
                <img
                  src={simple}
                  alt="bar_chart"
                  className="w-6 h-6 filter brightness-0 invert"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Daily Registered Users
                </h3>
                <p className="text-xs text-gray-500">Last 7 days Performance</p>
              </div>
            </div>
            <div className="p-2 rounded-xl">
              <img
                src={carbon}
                alt="skill_level"
                className="w-6 h-6"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(35%) sepia(99%) saturate(1798%) hue-rotate(201deg) brightness(97%) contrast(99%)",
                }}
              />
            </div>
          </div>

          <div className="h-50 pt-4 ">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                data={dailyActiveUsersData}
                margin={{ top: 5, right: 15, left: 0, bottom: 5 }}
                barCategoryGap="20%"
              >
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0EA5E9" />
                    <stop offset="50%" stopColor="#3073F1" />
                    <stop offset="100%" stopColor="#1D44B5" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                />
                <YAxis
                  tickFormatter={(value) =>
                    value === 0 ? "0" : value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value
                  }
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  width={35}
                  domain={[0, maxUsers]}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  formatter={(value) => [
                    value.toLocaleString(),
                    "Registered Users",
                  ]}
                  labelFormatter={(label, payload) => {
                    if (payload && payload.length > 0) {
                      return payload[0].payload.date;
                    }
                    return label;
                  }}
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.7)",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                />
                <Bar
                  dataKey="users"
                  fill="url(#barGradient)"
                  radius={[5, 5, 0, 0]}
                  barSize={53}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly summary */}
          <div className="grid grid-cols-7 gap-2 text-xs text-gray-600 mt-4">
            {dailyActiveUsersData.map((item, index) => (
              <div key={index} className="text-center">
                <div className="font-medium">{item.day}</div>
                <div className="text-gray-900 font-medium">{item.users.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* User Distribution Chart */}
        <div className="w-full lg:w-[45%] bg-white rounded-lg border border-gray-200 p-6 flex flex-col" style={{ boxShadow: '0px 2px 10.2px -1px #00000040' }}>
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}
          
          <div className="flex items-center mb-8 justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#265BE1] rounded-lg">
                <img
                  src={tabler_clock}
                  alt="clock"
                  className="w-6 h-6 filter brightness-0 invert"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  User Distribution
                </h3>
                <p className="text-sm text-gray-500">Free vs Paid User</p>
              </div>
            </div>
            <div className="p-2 rounded-xl">
              <img
                src={clock_down}
                alt="clock_down"
                className="w-6 h-6"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(35%) sepia(99%) saturate(1798%) hue-rotate(201deg) brightness(97%) contrast(99%)",
                }}
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 my-auto">
            {/* Donut Chart */}
            <div className="relative w-full h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    startAngle={90}
                    endAngle={-270}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {userDistributionData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Centered Percentage */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  {registeredPercentage}%
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full flex flex-col gap-4">
              <div className="flex items-center gap-3 bg-blue-100 px-2 py-2 rounded-lg">
                <span className="w-3 h-3 rounded-full bg-[#3B82F6]"></span>
                <span className="text-sm text-gray-700 flex-1">Registered</span>
                <span className="text-sm font-semibold text-gray-800">
                  {userDistributionData[0].value.toLocaleString()} ({registeredPercentage}%)
                </span>
              </div>

              <div className="flex items-center gap-3 bg-pink-100 px-2 py-2 rounded-lg">
                <span className="w-3 h-3 rounded-full bg-[#EC4899]"></span>
                <span className="text-sm text-gray-700 flex-1">
                  Non-Registered
                </span>
                <span className="text-sm font-semibold text-gray-800">
                  {userDistributionData[1].value.toLocaleString()} ({100 - registeredPercentage}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}