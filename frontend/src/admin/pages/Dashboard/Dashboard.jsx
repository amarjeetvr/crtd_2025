import DashboardCard from "./DashboardCard";
import DashboardHighlight from "./DashboardHighlight";
import DashboardCharts from "./DashboardChart";
const Dashboard = () => {
  return (
    <div className="bg-white">
      <DashboardCard />
      <DashboardHighlight />
      <DashboardCharts />
      <p className="h- border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] mt-4 font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  );
};

export default Dashboard;
