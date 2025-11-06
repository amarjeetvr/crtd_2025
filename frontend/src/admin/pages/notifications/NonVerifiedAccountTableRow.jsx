import React, { useState } from 'react';
import { StatusBadge, NextStepBadge, ActionButton } from './NotificationTableComponents';
import ActionButtonModal from './ActionButtonOfEmailWhatsAppNotification';
import { UserRound, Hourglass, X } from 'lucide-react';
import { FaGraduationCap } from "react-icons/fa6";
import axiosInstance from "../../../config/axiosConfig";
import { toast, ToastContainer } from 'react-toastify';


// Helper to get color class for WhatsApp action
function getActionColor(action) {
  if (action === 'whatsapp') return 'bg-[#16A34A] hover:bg-green-500';
  return 'bg-gray-400';
}

// Table row component
const NonVerifiedAccountTableRow = ({ indexOfFirstItem, index, item, onSendNotification }) => {

  const [showModal, setShowModal] = useState(false);
  const [Emailtext, setEmailText] = useState("");
  const [sendVia, setSendVia] = useState("");






  const statusConfig = {
    'Account Created': { bg: 'bg-blue-100', text: 'text-blue-800', icon: <UserRound size={18} /> },
    'Personal Info Pending': { bg: 'bg-orange-100', text: 'text-orange-800', icon: <Hourglass size={20} /> },
    'Education Info Pending': { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: <FaGraduationCap size={24} /> },
    'Membership Pending': { bg: 'bg-purple-100', text: 'text-purple-800', icon: <Hourglass size={20} /> },
    'Inactive': { bg: 'bg-red-100', text: 'text-red-800', icon: <X size={14} /> }
  };

  const statusProps = statusConfig[item.status] || statusConfig['Personal Info Pending'];


  const nextStepProps = item.nextStep === 'Completed'
    ? { completed: true }
    : { completed: false, nextStep: item.nextStep };
  const actionProps = item.action === 'email'
    ? { colorClass: 'bg-[#D1D5DB] hover:bg-gray-400 text-gray-700 hover:text-white', iconSrc: '/src/assets/Logos/Email_icons/mdi_email-outline.png', label: 'Email' }
    : { colorClass: getActionColor(item.action), iconSrc: '/src/assets/Logos/Email_icons/whatsapp.png', label: 'WhatsApp' };

  const handleSend = async () => {
    onSendNotification(item.id);






    if (sendVia === "Email") {
      try {
        // call your backend API
        const res = await axiosInstance.put(
          `/api/emailWhatsappNotification/email-notification/${item.userId}`,
          {
            emailMessage: Emailtext,
          }
        );

        console.log("✅ Email sent:", res.data);
        toast.success("Email sent successfully")

        // Close modal after sending
        setShowModal(false);

      } catch (error) {
        console.error("❌ Error sending email:", error.response?.data || error.message);
      }

    } else if (sendVia === "WhatsApp") {


      //Dont delete this commented code


      //  try {
      // // call your backend API
      //   const res = await axios.put(
      //     `/api/emailWhatsappNotification/whatsApp-notification/${item.userId}`,   
      //     {
      //       whatsAppMessage: Emailtext,            
      //     }
      //   );

      //   console.log("✅ Whatsapp Message sent:", res.data);
      //     toast.success("Whatsapp Message sent successfully")

      //     // Close modal after sending
      //     setShowModal(false);

      //   } catch (error) {
      //     console.error("❌ Error sending email:", error.response?.data || error.message);
      //   }

    }


  };




  return (
    <>
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="pl-2 sm:pl-4 py-4 whitespace-nowrap text-sm text-gray-900">
          {indexOfFirstItem + index + 1}.
        </td>
        <td className="pl-2 sm:pl-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          {item.fullName}
        </td>
        <td className="pl-2 sm:pl-3 py-4 whitespace-nowrap text-sm text-gray-500">
          {item.email}
        </td>
        <td className="pl-2 sm:pl-3 py-4 whitespace-nowrap text-sm text-gray-500">
          {item.phoneNo}
        </td>
        <td className="pl-2 sm:pl-3 py-4 whitespace-nowrap text-sm text-gray-500">
          {item.passing}
        </td>
        <td className="w-[80px] pl-2 sm:pl-3 py-4 whitespace-nowrap text-sm text-gray-500">
          {item.birthPlace}
        </td>
        <td className="pl-2 sm:pl-3 py-4 whitespace-nowrap text-sm text-gray-500">
          {item.state}
        </td>
        <td className="pl-2 sm:pl-3 py-4 text-sm max-w-[140px]">
          <StatusBadge status={item.status} icon={statusProps.icon} bg={statusProps.bg} text={statusProps.text} />
        </td>
        <td className="pl-2 sm:pl-3 py-4 text-sm text-gray-500 max-w-[120px]">
          <NextStepBadge {...nextStepProps} />
        </td>
        <td className="px-2 sm:px-3 py-4 whitespace-wrap text-sm font-medium">
          {/* <ActionButton {...actionProps} onClick={() => onSendNotification(item.id)} /> */}
          {/* <ActionButton {...actionProps} onClick={() => setShowModal(true)} /> */}

          <div className="w-full max-w-xs">
            <button
              onClick={() => {


                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                if (subAdminData && subAdminData.moduleAccess) {
                  // Extract ticketsRaised module
                  const EmailAndWhatsApp = subAdminData.moduleAccess.emailAndWhatsApp;


                  // Example usage
                  if (EmailAndWhatsApp.view && EmailAndWhatsApp.edit) {
                    // Both view and edit are true → allow action
                    setSendVia("Email");
                    setShowModal(true);
                  } else if (EmailAndWhatsApp.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                  } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                  }
                } else {
                  setSendVia("Email");
                  setShowModal(true);
                }




              }}
              className="flex items-center justify-center gap-2 w-full rounded-md border border-gray-300 bg-white p-2 cursor-pointer text-[12px] shadow-sm hover:bg-gray-100 focus:border-blue-500 focus:ring focus:ring-blue-200"
            >
              {/* Email SVG icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#929292"
                  d="m20 8l-8 5l-8-5V6l8 5l8-5m0-2H4c-1.11 0-2 .89-2 2v12a2 
        2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2"
                />
              </svg>
              Email
            </button>
          </div>


        </td>
      </tr>
      <ActionButtonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSend={handleSend}
        data={setEmailText}
        clicked={item.status}
      />
    </>
  );
};

export default NonVerifiedAccountTableRow;
