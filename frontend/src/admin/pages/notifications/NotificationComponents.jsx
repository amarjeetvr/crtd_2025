import React from 'react';

const NotificationCard = ({ title, value, icon, bgColor, textColor, bgicon }) => (
  <div className={`flex justify-between items-start ${bgColor} rounded-xl p-4 shadow w-[72] h-[36] relative`}> {/* w-72 h-36 */}
    <div className="flex flex-col justify-between h-full">
      <p className={`text-gray-600 text-[21px] font-bold ${textColor}`}>{title}</p>
      <p className="text-black text-4xl font-bold mt-1">{value}</p>
    </div>
    <div className={`${bgicon} h-10 w-10 flex justify-center items-center rounded-[10px] relative shadow-lg`}> {/* h-10 w-10 shadow-lg */}
      {icon}
      <div className="bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0"></div>
    </div>
  </div>
);

const NotificationTableRow = ({ notification, getPriorityClass, getStatusClass, EyeIcon, CheckCircle, Eye, Trash2 }) => (
  <tr className="hover:bg-gray-50">
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{notification.time}</td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{notification.type}</td>
    <td className="px-6 py-4 text-sm text-gray-900">{notification.summary}</td>
    <td className="px-6 py-4 whitespace-nowrap">
      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityClass(notification.priority)}`}>{notification.priority}</span>
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm">
      <span className={`inline-flex items-center gap-1 ${getStatusClass(notification.status)}`}>
        {notification.status === "Unread" && <EyeIcon size={16} className="inline-block" />}
        {notification.status}
      </span>
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
      <div className="flex items-center space-x-2">
        <button className="text-gray-500 hover:text-green-600 p-1 rounded-full hover:bg-gray-100 transition-colors" title="Mark as Read">
          <CheckCircle size={18} />
        </button>
        <button className="text-gray-500 hover:text-blue-600 p-1 rounded-full hover:bg-gray-100 transition-colors" title="View Details">
          <Eye size={18} />
        </button>
        <button className="text-gray-500 hover:text-red-600 p-1 rounded-full hover:bg-gray-100 transition-colors" title="Delete">
          <Trash2 size={18} />
        </button>
      </div>
    </td>
  </tr>
);

export { NotificationCard, NotificationTableRow };
