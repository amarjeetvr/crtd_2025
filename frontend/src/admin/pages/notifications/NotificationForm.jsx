import React from 'react';
const NotificationForm = ({
  subject,
  setSubject,
  message,
  setMessage,
  selectedTemplate,
  setSelectedTemplate,
  handleEditTemplate,
  handleSave,
  templateOptions = [],
  title = 'Email Template',
  showEdit = true,
}) => (
  <div className="p-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
    <div className="rounded-xl p-5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[24px] font-semibold text-gray-900 ">{title}</h3>
        {showEdit && (
          <button
            onClick={handleEditTemplate}
            className="flex items-center gap-2 px-4 py-3 bg-[#095EFC] text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
          >
            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.125 14.8798L9.98638 14.8666L18.4144 6.51913C18.7451 6.18838 18.9271 5.74913 18.9271 5.28188C18.9271 4.81463 18.7451 4.37538 18.4144 4.04463L17.0266 2.65688C16.3651 1.99538 15.211 1.99888 14.5548 2.65426L6.125 11.0035V14.8798ZM15.7894 3.89413L17.1798 5.27926L15.7824 6.66351L14.3946 5.27663L15.7894 3.89413ZM7.875 11.7333L13.1513 6.50688L14.539 7.89463L9.26363 13.1193L7.875 13.1236V11.7333Z" fill="white" />
              <path d="M4.375 18.375H16.625C17.5901 18.375 18.375 17.5901 18.375 16.625V9.0405L16.625 10.7905V16.625H7.13825C7.1155 16.625 7.09188 16.6337 7.06913 16.6337C7.04025 16.6337 7.01137 16.6259 6.98163 16.625H4.375V4.375H10.3661L12.1161 2.625H4.375C3.40987 2.625 2.625 3.40987 2.625 4.375V16.625C2.625 17.5901 3.40987 18.375 4.375 18.375Z" fill="white" />
            </svg>

            Edit Template
          </button>
        )}
      </div>
      <div className="space-y-6">
        {/* Use Saved Template */}
        <div>
          <label className="block text-sm font-medium text-black-700 mb-2 w-[319px] h-[30px] text-[15px] ">
            Use Saved Template (Optional)
          </label>
          <div className="relative w-full h-[48px]">
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="text-[#797979] w-full h-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            >
              <option value="">Select Template...</option>
              {templateOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* Dropdown Icon */}
            <div className="absolute top-2 right-2 w-[31px] h-[31px]">
              <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M16.8677 20.744C16.5044 21.1068 16.012 21.3106 15.4985 21.3106C14.9851 21.3106 14.4926 21.1068 14.1294 20.744L6.82111 13.4383C6.45782 13.0749 6.25379 12.582 6.25391 12.0681C6.25403 11.5542 6.45829 11.0614 6.82176 10.6981C7.18523 10.3348 7.67813 10.1307 8.19203 10.1309C8.70593 10.131 9.19873 10.3352 9.56203 10.6987L15.4985 16.6352L21.435 10.6987C21.8003 10.3456 22.2896 10.1501 22.7976 10.1543C23.3056 10.1584 23.7917 10.362 24.1511 10.721C24.5105 11.0801 24.7145 11.5659 24.7191 12.0739C24.7238 12.582 24.5287 13.0715 24.1759 13.437L16.869 20.7453L16.8677 20.744Z" fill="#6B6B6B" />
              </svg>
            </div>
          </div>
        </div>
        {/* Subject */}
        <div>
          <label className="block text-[15px] font-medium text-black-700 mb-2 w-[319px] h-[30px]">
            Subject
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter email subject..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-[48px]"
          />
        </div>
        {/* Message */}
        <div>
          <label className="block text-[15px] font-medium text-black-700 mb-2 ">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message here..."
            rows={8}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>
        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 justify-end">
          <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default NotificationForm;
