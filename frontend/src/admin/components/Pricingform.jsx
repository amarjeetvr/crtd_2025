import React, { useState } from "react";
import axiosInstance from "../../config/axiosConfig";
import { CheckCircle, ShieldCheck, Lock } from "lucide-react";
import { toast } from "react-toastify";

const PricingForm = ({ onClose, currentMembership, onSave }) => {
  const [heading, setHeading] = useState(currentMembership.heading);
  const [subContents, setSubContents] = useState(currentMembership.subContents);
  const [highlightContents, setHighlightContents] = useState(
    currentMembership.highlightContents
  );
  const [pricing, setPrice] = useState(currentMembership.pricing);
  const [priceLabel, setPriceLabel] = useState(currentMembership.priceLabel);

  // Auto-generate button name based on pricing
  const generatedButtonName = `Pay ₹${pricing} & Get Access`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedData = {
      heading,
      subContents,
      highlightContents,
      pricing,
      priceLabel,
      buttonName: generatedButtonName, // Use auto-generated button name
    };

    try {
      await axiosInstance.post(
        "/api/membership/update-membership-details",
        updatedData
      );
      console.log("Membership updated successfully.");
      toast.success("Membership updated successfully")
    } catch (error) {
      console.error("Failed to update membership:", error);
    }

    onSave(updatedData);
    onClose();
  };

  const handleSubContentChange = (index, value) => {
    const newSubContents = [...subContents];
    newSubContents[index] = value;
    setSubContents(newSubContents);
  };

  const handleHighlightContentChange = (index, value) => {
    const newHighlightContents = [...highlightContents];
    newHighlightContents[index] = value;
    setHighlightContents(newHighlightContents);
  };

  return (
    <div className="fixed inset-0 backdrop-contrast-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black text-3xl leading-none cursor-pointer"
        >
          &times;
        </button>

        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-900 text-left">
          Pricing Plan - Edit
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Heading */}
          <div>
            <label
              htmlFor="heading"
              className="block text-gray-700 font-medium mb-1"
            >
              Heading
            </label>
            <input
              type="text"
              id="heading"
              placeholder="1-Year Premium Membership"
              className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-[#374151]"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
            />
          </div>

          {/* Sub Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Sub Content
            </label>
            <div className="border border-gray-300 rounded-md px-4 py-2 space-y-2">
              {subContents.map((content, index) => (
                <div key={index} className="flex items-center">
                  <div className="mr-2">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="7" cy="7" r="7" fill="#16A34A" />
                      <path
                        d="M6.22656 8.82861L9.8405 4.66477"
                        stroke="white"
                        stroke-width="1.16667"
                        stroke-linecap="round"
                      />
                      <path
                        d="M5.08349 6.86058C4.85568 6.63277 4.48633 6.63277 4.25853 6.86058C4.03072 7.08838 4.03072 7.45773 4.25853 7.68554L5.08349 6.86058ZM6.22656 8.82861L6.63904 8.41613L5.08349 6.86058L4.67101 7.27306L4.25853 7.68554L5.81408 9.24109L6.22656 8.82861Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    className="w-full bg-transparent outline-none text-[#374151]"
                    value={content}
                    onChange={(e) =>
                      handleSubContentChange(index, e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Highlight Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Highlight Content
            </label>
            <div className="border border-gray-300 rounded-md px-4 py-3 space-y-2">
              {highlightContents.map((content, index) => (
                <div key={index} className="flex items-center">
                  {index === 0 ? (
                    <div className="mr-2">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.8454 9.11247H16.9869C17.8685 9.11247 18.9667 10.1591 18.9855 10.9293C18.7636 14.124 19.3099 17.671 18.9966 20.8246C18.8832 21.9628 17.9724 22.6893 16.6751 22.7712C12.0212 23.0634 6.96348 22.5473 2.26707 22.7678C1.04534 22.6381 0.204614 21.8918 0.0983426 20.8253C-0.213387 17.6887 0.336863 14.1684 0.102279 10.9914C0.0951938 10.1988 1.20042 9.11315 2.10884 9.11315H3.25028C3.30066 7.19526 2.93068 5.39139 4.08313 3.65648C6.31011 0.304095 11.8252 -0.042751 14.5402 3.04199C16.1965 4.92438 15.8289 6.87914 15.8454 9.11315V9.11247ZM13.72 9.11247V5.80105C13.72 5.54638 13.3445 4.80831 13.1823 4.56046C11.6056 2.1503 7.49484 2.14415 5.91336 4.56046C5.7512 4.80831 5.37571 5.54638 5.37571 5.80105V9.11247H13.72Z"
                          fill="#4B5563"
                        />
                      </svg>
                    </div>
                  ) : (
                    <div className="mr-2">
                      <svg
                        width="22"
                        height="23"
                        viewBox="0 0 22 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M21.8964 5.55044C21.8536 5.12064 21.6971 4.90649 21.3049 4.67736C18.0911 3.60362 14.9296 2.03643 11.7254 0.987389C11.464 0.90128 11.2591 0.809929 11 0.804688C10.9428 0.804688 10.883 0.806934 10.8193 0.81517L0.696793 4.67736C0.303028 4.90649 0.147297 5.12214 0.104531 5.55044C-0.123013 7.79827 0.0165797 11.6253 0.566076 13.8139C1.6925 18.3059 5.4244 22.7012 10.0584 24.4728C10.5248 24.6518 10.7628 24.7409 11 24.7409C11.2373 24.7409 11.4753 24.6518 11.9425 24.4728C16.6112 22.6885 20.3754 18.2265 21.4655 13.6919C21.9843 11.5324 22.1199 7.76233 21.8964 5.55044ZM19.5281 13.1678C18.6825 16.7843 16.1658 20.0303 12.7688 21.9457C12.4952 22.0999 11.368 22.7117 11 22.7776V2.77397L11.0267 2.76424L19.867 6.12325C19.8331 8.47516 20.0688 10.8563 19.5281 13.1678Z"
                          fill="#16A34A"
                        />
                      </svg>
                    </div>
                  )}
                  <input
                    type="text"
                    className={`w-full bg-transparent  outline-none ${
                      index === 1
                        ? "text-[#16A34A] font-medium"
                        : "text-[#374151]"
                    }`}
                    value={content}
                    onChange={(e) =>
                      handleHighlightContentChange(index, e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Row */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label
                htmlFor="price"
                className="block text-gray-700 font-medium mb-1"
              >
                Pricing
              </label>
              <input
                type="text"
                id="price"
                placeholder="1000"
                className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-[#374151]"
                value={pricing}
                onChange={(e) => {
                  const value = e.target.value;
                  // Only allow numbers (no special characters)
                  if (value === '' || /^\d+$/.test(value)) {
                    setPrice(value);
                  }
                }}
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="priceLabel"
                className="block text-gray-700 font-medium mb-1"
              >
                Pricing Label
              </label>
              <input
                type="text"
                id="priceLabel"
                placeholder="per year"
                className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-[#374151]"
                value={priceLabel}
                onChange={(e) => setPriceLabel(e.target.value)}
              />
            </div>
          </div>

          {/* Button Name */}
          <div>
            <label
              htmlFor="buttonName"
              className="block text-gray-700 font-medium mb-1"
            >
              Button Name
            </label>
            <input
              type="text"
              id="buttonName"
              placeholder="Pay ₹1000 & Get Access →"
              className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-[#374151] bg-gray-100 cursor-not-allowed"
              value={generatedButtonName}
              disabled
              readOnly
            />
            <p className="text-xs text-gray-500 mt-1">
              Button name is auto-generated based on pricing
            </p>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-semibold cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PricingForm;
