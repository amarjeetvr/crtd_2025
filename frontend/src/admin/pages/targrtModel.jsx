// import React, { useState } from 'react';

// function TargetModal({ targetData, onClose, onSave }) {
//   const [newTarget, setNewTarget] = useState(targetData.target);

//   const handleSubmit = () => {
//     const updatedRow = {
//       ...targetData,
//       target: newTarget,
//     };
//     onSave(updatedRow);
//   };

//   return (
//     <div className="absolute inset-0 bg-white bg-opacity-95 flex items-center justify-center z-10">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative border border-gray-200">
//         <button
//           onClick={onClose}
//           className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl"
//         >
//           &times;
//         </button>
//         <h2 className="text-xl font-bold mb-4">
//           Edit Target for {targetData.month}
//         </h2>

//         <label className="block text-sm text-gray-600 mb-1">Target Amount (₹)</label>
//         <input
//           type="text"
//           value={newTarget}
//           onChange={(e) => setNewTarget(e.target.value)}
//           className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//         />

//         <div className="flex justify-end space-x-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default TargetModal;





import React, { useState } from 'react';
import { Wallet, DollarSign, Target, Tag, Bell, ShieldCheck, Lock, Edit, ArrowRight, Check, CreditCard, X } from 'lucide-react';

// Assuming Highlights is an SVG or image, ensure the path is correct
// For the purpose of a self-contained example, I'll use a placeholder if the asset path is not directly accessible.
// If you have a public URL for the SVG, you can replace the placeholder.
// import Highlights from '../../assets/TicketManagement/Frame 1984083227.svg'; // Original import

// Mock component for PricingForm, assuming it exists
const PricingForm = ({ onClose, currentMembership, onSave }) => (
  <div className="absolute inset-0  bg-opacity-50 backdrop-contrast-50 flex items-center justify-center z-20">
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative border border-gray-200">
      <button onClick={onClose} className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl">
        &times;
      </button>
      <h2 className="text-2xl font-bold mb-4">Edit Membership Details</h2>
      <p>This is a placeholder for the Pricing Form.</p>
      <button
        onClick={onClose}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Close
      </button>
    </div>
  </div>
);

// TargetModal component has been moved into this file to resolve the import error.
const TargetModal = ({ targetData, onClose, onSave }) => {


  
  // Use state to manage the new target value
  const [newTarget, setNewTarget] = useState(
    // Clean the initial target value to be a number for the input
    targetData.target
    // parseInt(targetData.target.replace(/[^\d]/g, ""), 10) || ""
  );

  const handleSave = () => {
    // Get the total amount as a number
    const totalAmount = parseInt(targetData.totalAmount.replace(/[^\d]/g, ""), 10);
    // Get the new target as a number
    const target = parseInt(newTarget, 10);

    // Calculate new progress and status
    const progress = Math.floor((totalAmount / target) * 100);
    const status = totalAmount >= target ? "Achieved" : "Not Achieved";

    // Create the updated row object to send back to the parent
    const updatedRow = {
      ...targetData,
      target: `₹${newTarget.toLocaleString()}`, // Format the target back to a string with "₹"
      progress,
      status,
    };

    // Call the onSave function from the parent component
    onSave(updatedRow);
  };

  return (
    // Modal container with a semi-transparent black background
    <div className="fixed inset-0 backdrop-contrast-50 bg-opacity-50 flex justify-center items-center z-50 p-4">
      {/* Modal content box */}
      <div className="bg-white p-6 rounded-lg w-full max-w-sm shadow-lg border border-gray-200 relative">
        {/* Close button with the 'X' icon */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black transition-colors cursor-pointer"
        >
          <X size={24} />
        </button>
        {/* Modal title */}
        <h2 className="text-xl font-semibold mb-4 text-black font-[Poppins]">
          Target Amount – Edit
        </h2>

        {/* Form input field */}
        <label htmlFor="target-input" className="block text-sm font-medium text-black mb-1 font-[Poppins]">
          Target Amount
        </label>
        <input
          id="target-input"
          type="number"
          value={newTarget}
          onChange={(e) => setNewTarget(e.target.value)}
          className="w-full border-1 border-[#636363] rounded-lg px-4 py-2 mb-6 transition-colors hover:border-2 font-[Poppins]"
          placeholder="Enter new target amount"
          min="1"
          onKeyDown={(e) => {
            if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
              e.preventDefault();
            }
          }}
        />

        {/* Action buttons */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg cursor-pointer font-medium hover:bg-blue-700 transition-colors"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};
export default TargetModal; // <-- This line is crucial!