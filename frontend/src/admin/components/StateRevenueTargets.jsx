// StateRevenueTargets.jsx
import React, { useState } from "react";
import { FiFilter } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

import Green from "../../assets/Green.png";
import Greenc from "../../assets/Greenc.png";
import Redw from "../../assets/Redw.png";
import Editv from "../../assets/Editv.png";

const StateRevenueTargets = ({ onClose }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const data = [
    {
      id: 1,
      state: "Maharashtra",
      target: "₹ 1.0 Cr",
      targetDate: "12/02/25",
      currentRevenue: "₹ 85,00,000",
      progress: 70,
      targetUsers: 8620,
      registeredUsers: 4562,
      nonRegisteredUsers: 4058,
    },
    {
      id: 2,
      state: "Karnataka",
      target: "₹ 1.0 Cr",
      targetDate: "20/04/25",
      currentRevenue: "₹ 72,00,000",
      progress: 50,
      targetUsers: 5200,
      registeredUsers: 3450,
      nonRegisteredUsers: 4526,
    },
    {
      id: 3,
      state: "Tamil Nadu",
      target: "₹ 1.0 Cr",
      targetDate: "01/01/25",
      currentRevenue: "₹ 68,00,000",
      progress: 43,
      targetUsers: 6610,
      registeredUsers: 4560,
      nonRegisteredUsers: 8462,
    },
    {
      id: 4,
      state: "Gujarat",
      target: "₹ 1.0 Cr",
      targetDate: "23/02/25",
      currentRevenue: "₹ 59,00,000",
      progress: 40,
      targetUsers: 5872,
      registeredUsers: 3654,
      nonRegisteredUsers: 2568,
    },
    {
      id: 5,
      state: "Delhi",
      target: "₹ 1.0 Cr",
      targetDate: "19/07/25",
      currentRevenue: "₹ 92,00,000",
      progress: 77,
      targetUsers: 8200,
      registeredUsers: 6542,
      nonRegisteredUsers: 4589,
    },
    {
      id: 6,
      state: "Punjab",
      target: "₹ 1.0 Cr",
      targetDate: "19/07/25",
      currentRevenue: "₹ 90,00,000",
      progress: 75,
      targetUsers: 7500,
      registeredUsers: 8620,
      nonRegisteredUsers: 1972,
    },
    {
      id: 7,
      state: "Rajasthan",
      target: "₹ 90 L",
      targetDate: "05/06/25",
      currentRevenue: "₹ 65,00,000",
      progress: 60,
      targetUsers: 6400,
      registeredUsers: 4200,
      nonRegisteredUsers: 2200,
    },
    {
      id: 8,
      state: "Uttar Pradesh",
      target: "₹ 1.2 Cr",
      targetDate: "11/09/25",
      currentRevenue: "₹ 1,00,00,000",
      progress: 83,
      targetUsers: 9800,
      registeredUsers: 7200,
      nonRegisteredUsers: 2600,
    },
    {
      id: 9,
      state: "West Bengal",
      target: "₹ 80 L",
      targetDate: "14/10/25",
      currentRevenue: "₹ 60,00,000",
      progress: 75,
      targetUsers: 5500,
      registeredUsers: 3500,
      nonRegisteredUsers: 2000,
    },
    {
      id: 10,
      state: "Bihar",
      target: "₹ 70 L",
      targetDate: "25/11/25",
      currentRevenue: "₹ 48,00,000",
      progress: 68,
      targetUsers: 4800,
      registeredUsers: 3100,
      nonRegisteredUsers: 1700,
    },
  ];

  return (
    <div className="relative bg-white rounded-md shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4">
        <h2 className="text-lg font-semibold">State-wise Revenue Targets</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-1 px-3 py-1 border rounded hover:bg-gray-100"
          >
            <FiFilter /> Filter
          </button>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <IoClose size={20} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="text-sm min-w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-center">S.No.</th>
              <th className="p-2 text-left">State</th>
              <th className="p-2">Target(₹)</th>
              <th className="p-2">Target Date</th>
              <th className="p-2">Current Revenue</th>
              <th className="p-2">Progress</th>
              <th className="p-2 text-center">Target Users</th>
              <th className="p-2 text-center">Registered Users</th>
              <th className="p-2 text-center">Non-Registered Users</th>
              <th className="p-2 text-center">Edit</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="p-2 text-center">{index + 1}</td>
                <td className="p-2 font-medium">{row.state}</td>
                <td className="p-2">{row.target}</td>
                <td className="p-2">{row.targetDate}</td>
                <td className="p-2">{row.currentRevenue}</td>
                <td className="p-2">
                  <div className="flex items-center gap-2">
                    <span>{row.progress}%</span>
                    <div className="w-24 bg-gray-200 h-2 rounded">
                      <div
                        className={`h-2 rounded ${
                          row.progress >= 70 ? "bg-green-500" : "bg-blue-500"
                        }`}
                        style={{ width: `${row.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="p-2 text-center">
                  <div className="flex flex-col items-center">
                    <img src={Green} alt="Green" className="w-[12px] h-[11px] mb-1" />
                    {row.targetUsers.toLocaleString()}
                  </div>
                </td>
                <td className="p-2 text-center">
                  <div className="flex flex-col items-center">
                    <img src={Greenc} alt="Greenc" className="w-[12px] h-[11px] mb-1" />
                    {row.registeredUsers.toLocaleString()}
                  </div>
                </td>
                <td className="p-2 text-center">
                  <div className="flex flex-col items-center">
                    <img src={Redw} alt="Redw" className="w-[12px] h-[11px] mb-1" />
                    {row.nonRegisteredUsers.toLocaleString()}
                  </div>
                </td>
                <td className="p-2 text-center">
                  <img
                    src={Editv}
                    alt="Editv"
                    className="w-5 h-5 cursor-pointer"
                    onClick={() => setSelectedRow(row)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Filter Dropdown */}
      {showFilter && (
        <div className="absolute top-16 right-6 w-64 bg-white shadow-lg rounded-md p-4 z-50">
          <div className="mb-2 flex gap-2">
            <button className="bg-blue-500 text-white px-2 py-1 rounded text-xs">
              Any Data
            </button>
            <input
              type="text"
              placeholder="Tamil Nadu"
              className="border px-2 py-1 text-xs w-full rounded"
            />
          </div>
          <div className="mb-2">
            <label className="block text-xs mb-1">From</label>
            <input
              type="date"
              defaultValue="2024-06-16"
              className="border px-2 py-1 text-xs w-full rounded"
            />
          </div>
          <div className="mb-2">
            <label className="block text-xs mb-1">To</label>
            <input
              type="date"
              defaultValue="2025-07-16"
              className="border px-2 py-1 text-xs w-full rounded"
            />
          </div>
          <div className="space-y-1 mt-2">
            {["Today", "Weekly", "Monthly", "Yearly"].map((label) => (
              <button
                key={label}
                className="w-full text-left px-2 py-1 border rounded text-xs hover:bg-gray-100"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {selectedRow && (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
          <div className="bg-white w-[873px] h-[483px] rounded-lg shadow-lg p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedRow(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-4">
              State - {selectedRow.state}
            </h2>
            <h3 className="text-lg font-semibold mb-2">Annual revenue Target</h3>
            <p className="font-medium mb-4">Track Progress</p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">State</label>
                <input
                  type="text"
                  value={selectedRow.state}
                  disabled
                  className="border rounded px-3 py-2 w-full bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Target</label>
                <input
                  type="text"
                  defaultValue={selectedRow.target}
                  className="border rounded px-3 py-2 w-full"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Target Date</label>
                <input
                  type="text"
                  defaultValue={selectedRow.targetDate}
                  className="border rounded px-3 py-2 w-full"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Start Date</label>
                <input
                  type="text"
                  defaultValue={selectedRow.targetDate}
                  className="border rounded px-3 py-2 w-full"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Target Users</label>
                <input
                  type="text"
                  defaultValue={selectedRow.targetUsers}
                  className="border rounded px-3 py-2 w-full"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setSelectedRow(null)}
                className="px-4 py-2 border rounded"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded">
                Update Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StateRevenueTargets;
