import React, { useState, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const solidColors = [
  "rgba(11, 41, 113, 1)",
  "rgba(30, 78, 184, 1)",
  "rgba(48, 115, 241, 1)",
  "rgba(90, 151, 247, 1)",
];
const gradientFills = [
  "url(#gradient1)",
  "url(#gradient2)",
  "url(#gradient3)",
  "url(#gradient4)",
];

const HoverBox = ({ item, color }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="relative flex items-center gap-3 bg-[#F5F8FF] px-4 py-2 rounded-lg border border-blue-100 transition-all"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div
        className="w-5 h-full absolute left-0 top-0 rounded-l-md"
        style={{ backgroundColor: color }}
      ></div>
      <div className="pl-3">
        <span className="text-gray-800 text-sm font-medium whitespace-nowrap">
          {item.name}
        </span>
      </div>

      {showTooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-4 py-1 bg-white text-blue-900 border border-blue-300 text-xs rounded shadow-md whitespace-nowrap z-10">
          {item.value.toLocaleString()}
        </div>
      )}
    </div>
  );
};

const CustomPieChart = ({ pieData }) => {
  const [tooltip, setTooltip] = useState(null);
  const chartRef = useRef(null);

  return (
    <div className="flex gap-6 items-center justify-center ">
      <div
        ref={chartRef}
        className="relative w-[250px] h-[250px]"
        style={{ outline: "none" }}
        onMouseDown={(e) => e.preventDefault()}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart
            width={250}
            height={250}
            style={{ outline: "none", focus: "outline-none" }}
            className="focus:outline-none"
          >
            <defs>
              <linearGradient id="gradient1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="66.21%" stopColor="#0B2971" />
                <stop offset="76.96%" stopColor="#071C51" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="69.07%" stopColor="#1E4EBB" />
                <stop offset="106.57%" stopColor="#0B2971" />
              </linearGradient>
              <linearGradient id="gradient3" x1="0" y1="0" x2="1" y2="1">
                <stop offset="54.04%" stopColor="#3073F1" />
                <stop offset="95.35%" stopColor="#000851" />
              </linearGradient>
              <linearGradient id="gradient4" x1="0" y1="0" x2="1" y2="1">
                <stop offset="51.12%" stopColor="#5A97F7" />
                <stop offset="89.48%" stopColor="#3072F0" />
              </linearGradient>
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="4"
                  floodColor="#000"
                  floodOpacity="0.2"
                />
              </filter>
            </defs>

            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={100}
              innerRadius={60}
              stroke="none"
              paddingAngle={0}
              isAnimationActive={false}
              onMouseEnter={(data, index, e) => {
                const rect = chartRef.current.getBoundingClientRect();
                setTooltip({
                  value: data.value,
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                });
              }}
              onMouseMove={(data, index, e) => {
                const rect = chartRef.current.getBoundingClientRect();
                setTooltip({
                  value: data.value,
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                });
              }}
              onMouseLeave={() => setTooltip(null)}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={gradientFills[index]}
                  filter="url(#shadow)"
                  className="focus:outline-none"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {tooltip && (
          <div
            className="absolute text-xs px-3 py-1 rounded bg-white border border-blue-200 shadow z-20"
            style={{
              left: tooltip.x,
              top: tooltip.y - 40,
              transform: "translateX(-50%)",
              pointerEvents: "none",
            }}
          >
            {tooltip.value.toLocaleString()}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center">
        <p className="text-[20px] font-semibold text-[rgba(50,58,70,1)] mb-5">
          Total Users
        </p>
        <div className="flex flex-col gap-4 w-[230px]">
          {pieData.map((item, index) => (
            <HoverBox key={index} item={item} color={solidColors[index]} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomPieChart;
