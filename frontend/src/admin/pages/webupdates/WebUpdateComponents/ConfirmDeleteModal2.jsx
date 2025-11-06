import React from 'react'

function ConfirmDeleteModal2({ isOpen, onClose, onConfirm ,deletedData}) {
   if (!isOpen) return null;
   
    
    
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-[400px] p-6">
        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Confirm Deletion</h2>
          <button
            onClick={
                ()=>{
                    onClose(false)
                }
                
            }
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-700">
            Are you sure you want to delete this Testimonial?
          </p>
          <p className="text-xs text-gray-500 mt-1">
            This action cannot be undone.
          </p>
        </div>

        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={()=>{
                    onClose(false)
                }}
            className="px-6 py-2 rounded-md font-semibold text-sm transition-colors duration-200 bg-gray-200 hover:bg-gray-300 text-gray-700 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
                onConfirm(deletedData)
                onClose(false)
            }}
            className="px-6 py-2 rounded-md font-semibold text-sm transition-colors duration-200 bg-red-600 hover:bg-red-700 text-white cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal2