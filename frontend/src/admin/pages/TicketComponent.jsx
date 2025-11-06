import React from 'react'
import { useState } from "react";

function TicketComponent({ description , showbox }) {
    const [open, setOpen] = useState(true);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/5 ">
        
      <div className="bg-white w-[400px] rounded-lg shadow-lg p-4 relative">
  {/* Header with Title + X */}
  <div className="flex justify-between items-center border-b pb-2">
    <h2 className="text-lg font-semibold">Description</h2>
    <button
      className="text-gray-600 hover:text-red-500 text-xl font-bold"
      onClick={() => showbox(false)}
    >
      ✕
    </button>
  </div>

  {/* Full Description */}
  <div className="mt-3 text-gray-700 text-sm leading-relaxed max-h-60 overflow-y-auto">
    <p className="break-words whitespace-pre-line">{description}</p>
  </div>
</div>
    </div>
  )
}

export default TicketComponent