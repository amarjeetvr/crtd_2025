import React, { useState } from "react";
import { FiAlertTriangle, FiX, FiCheck } from "react-icons/fi";
import { FaBullseye } from "react-icons/fa";
import useFresherjobs from "../../../hooks/useFresherjobs.jsx";
import PremiumMembershipCard from "../../student/payment/premiumMembershipCard";

const RegistrationRequiredModal = ({ open, onClose, onRegister }) => {
  const { openings } = useFresherjobs();
  const [showPremium, setShowPremium] = useState(false);
  
  if (!open) return null;

  if (showPremium) {
    onRegister();
  }

  return (
    <div
      className="fixed inset-0 z-[9999] bg-gray-200/40 backdrop-blur-sm overflow-y-auto"
      // style={{ width: "100vw", height: "100vh", left: 0, top: 0 }}
    >
      <div
        className="rounded-lg overflow-hidden bg-white shadow-lg w-full max-w-4xl mx-auto mt-20 md:mt-15"
        style={
          {
            // position: "absolute",
            // // left: 0,
            // // top: 0,
            // // width: "100vw",
            // // height: "100vh",
            // borderRadius: 0,
            // boxShadow: "none",
            // padding: 0,
            // margin: 0,
            // display: "flex",
            // flexDirection: "column",
          }
        }
      >
        {/* Header */}
        <div
          className="w-full flex flex-col items-center bg-[#FD2F2F] pt-6 pb-6 relative"
          style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="45"
            height="45"
            viewBox="0 0 45 45"
            fill="none"
          >
            <path
              d="M44.0772 35.685L27.0154 4.329C25.9084 2.27475 24.2524 1.125 22.4749 1.125C20.6974 1.125 19.0662 2.29725 17.9389 4.3515L0.91992 35.6872C-0.18258 37.7145 -0.30408 39.7935 0.60942 41.3798C1.52067 42.9705 3.34542 43.875 5.60217 43.875H39.3972C41.6539 43.875 43.4787 42.9705 44.3922 41.382C45.3034 39.7935 45.1819 37.7393 44.0772 35.6872M22.4997 10.9282C23.3884 10.9282 24.1084 11.6617 24.1084 12.5662V27.378C24.1084 28.2825 23.3884 29.016 22.4997 29.016C22.2864 29.0145 22.0754 28.9709 21.879 28.8877C21.6826 28.8046 21.5045 28.6834 21.355 28.5312C21.2056 28.379 21.0876 28.1988 21.008 28.0009C20.9283 27.803 20.8885 27.5913 20.8909 27.378V12.564C20.8909 11.6842 21.6109 10.9282 22.4997 10.9282ZM22.4997 37.08C21.1069 37.08 20.0022 35.9325 20.0022 34.515C20.0022 33.0975 21.1317 31.9478 22.4997 31.9478C23.8924 31.9478 24.9972 33.0952 24.9972 34.5127C24.9972 35.9302 23.8654 37.08 22.4997 37.08Z"
              fill="white"
            />
          </svg>
          <button
            className="absolute right-4 top-4 text-white text-2xl cursor-pointer focus:outline-none"
            onClick={onClose}
            aria-label="Close"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 35 35"
              fill="none"
            >
              <path
                d="M12.25 23.7825L17.5 18.5325L22.75 23.7825L23.7825 22.75L18.5325 17.5L23.7825 12.25L22.75 11.2175L17.5 16.4675L12.25 11.2175L11.2175 12.25L16.4675 17.5L11.2175 22.75L12.25 23.7825ZM17.5044 30.625C15.6902 30.625 13.984 30.2808 12.3856 29.5925C10.7883 28.9032 9.39847 27.9679 8.21625 26.7867C7.03403 25.6054 6.09826 24.2171 5.40896 22.6217C4.71965 21.0263 4.375 19.3205 4.375 17.5044C4.375 15.6883 4.71965 13.982 5.40896 12.3856C6.09729 10.7883 7.03111 9.39847 8.21042 8.21625C9.38972 7.03403 10.7785 6.09826 12.3769 5.40896C13.9752 4.71965 15.6815 4.375 17.4956 4.375C19.3098 4.375 21.016 4.71965 22.6144 5.40896C24.2117 6.09729 25.6015 7.0316 26.7837 8.21188C27.966 9.39215 28.9017 10.781 29.591 12.3783C30.2803 13.9757 30.625 15.6815 30.625 17.4956C30.625 19.3098 30.2808 21.016 29.5925 22.6144C28.9042 24.2127 27.9689 25.6025 26.7867 26.7837C25.6044 27.965 24.2161 28.9008 22.6217 29.591C21.0272 30.2813 19.3215 30.626 17.5044 30.625Z"
                fill="white"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div
          className="flex flex-col items-center mt-6 md:mt-7 mb-4 mx-auto w-full pl-2 sm:pl-0"
          style={{
            // paddingLeft: 0,
            paddingRight: 0,
            // marginLeft: 0,
            marginRight: 0,
          }}
        >
          <h2 className="text-[#FD2F2F] font-medium text-sm md:text-lg mb-1 text-center leading-6">
            Action Required !
          </h2>
          <h3 className="font-medium text-sm md:text-lg mb-4 text-center leading-6">
            Complete Your Registration First
          </h3>
          <div className="flex justify-center"></div>

          <div className="flex flex-col w-full items-center  border-b-2 border-[#CFCDCD] pb-2 pl-4 sm:pl-0 ">
            <div className="flex flex-col items-start">
              <p className="text-[#686868] font-normal text-center mb-6 max-w-[600px] text-sm md:text-base">
                Before you apply for this opportunity, please complete the
                one-time <br />
                registration payment. Your application cannot be <br />
                submitted until payment is confirmed.
                <br />
              </p>
              <div className="max-w-[600px]">
                <div className="flex items-center mb-4">
                  <span className=" rounded-md mr-4 -ml-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                    >
                      <path
                        d="M34.0925 5.90682L38.2825 6.74432C38.5075 6.78932 38.6925 6.95432 38.7575 7.17682C38.7903 7.2849 38.7933 7.39986 38.766 7.50947C38.7387 7.61909 38.6822 7.71925 38.6025 7.79932L35.17 11.2343C34.7587 11.6433 34.2025 11.8733 33.6225 11.8743H30.775L23.625 19.0268C23.7614 19.5419 23.7865 20.0801 23.6986 20.6056C23.6107 21.1311 23.4118 21.6319 23.1152 22.0745C22.8186 22.5171 22.431 22.8914 21.9784 23.1725C21.5258 23.4536 21.0185 23.635 20.4902 23.7047C19.962 23.7744 19.425 23.7306 18.9149 23.5765C18.4049 23.4223 17.9336 23.1612 17.5324 22.8106C17.1312 22.46 16.8093 22.028 16.5882 21.5432C16.3671 21.0584 16.2518 20.5321 16.25 19.9993C16.2499 19.4239 16.3822 18.8561 16.6367 18.34C16.8912 17.8239 17.261 17.3733 17.7176 17.0231C18.1742 16.6729 18.7053 16.4324 19.2697 16.3203C19.8341 16.2083 20.4167 16.2276 20.9725 16.3768L28.125 9.22182V6.37932C28.125 5.79932 28.355 5.24182 28.765 4.83182L32.2 1.39682C32.2801 1.31714 32.3802 1.26065 32.4898 1.23336C32.5995 1.20607 32.7144 1.20899 32.8225 1.24182C33.045 1.30682 33.21 1.49182 33.255 1.71682L34.0925 5.90682Z"
                        fill="#2563EB"
                      />
                      <path
                        d="M4.99974 20.0019C5.00231 22.1468 5.46485 24.2663 6.35616 26.2172C7.24747 28.1681 8.54682 29.9052 10.1666 31.3113C11.7863 32.7174 13.6887 33.7598 15.7456 34.3681C17.8024 34.9764 19.9658 35.1365 22.0898 34.8377C24.2138 34.5388 26.2489 33.7879 28.058 32.6356C29.8671 31.4833 31.4081 29.9564 32.5769 28.158C33.7457 26.3595 34.5153 24.3313 34.8336 22.2102C35.1519 20.089 35.0117 17.9243 34.4222 15.8619C34.3395 15.621 34.3066 15.3657 34.3257 15.1117C34.3447 14.8576 34.4153 14.6101 34.533 14.3842C34.6508 14.1583 34.8133 13.9587 35.0106 13.7976C35.208 13.6365 35.4361 13.5173 35.681 13.4471C35.9259 13.377 36.1825 13.3574 36.4352 13.3896C36.6879 13.4218 36.9315 13.5051 37.151 13.6344C37.3705 13.7637 37.5613 13.9364 37.712 14.1418C37.8626 14.3473 37.9699 14.5812 38.0272 14.8294C39.1686 18.8233 38.9518 23.083 37.4109 26.9403C35.87 30.7976 33.0922 34.0342 29.5133 36.1425C25.9344 38.2507 21.7568 39.1112 17.6361 38.5889C13.5154 38.0667 9.68459 36.1913 6.74474 33.2569C3.8081 30.3178 1.93068 26.4867 1.40725 22.365C0.883821 18.2433 1.74402 14.0645 3.8528 10.4846C5.96157 6.90477 9.1995 4.1266 13.0582 2.58629C16.917 1.04599 21.178 0.830774 25.1722 1.97444C25.6478 2.11347 26.0491 2.43511 26.2883 2.86907C26.5274 3.30303 26.5851 3.81403 26.4487 4.29038C26.3122 4.76674 25.9928 5.16972 25.5602 5.41127C25.1275 5.65281 24.6168 5.71327 24.1397 5.57944C21.9062 4.93806 19.5541 4.82441 17.2691 5.24744C14.9841 5.67048 12.8286 6.61863 10.9727 8.01712C9.1168 9.4156 7.61119 11.2262 6.57464 13.306C5.53808 15.3859 4.99894 17.6781 4.99974 20.0019Z"
                        fill="#2563EB"
                      />
                      <path
                        d="M12.4992 19.9994C12.4994 21.3658 12.8726 22.7063 13.5787 23.8763C14.2847 25.0462 15.2968 26.0012 16.5057 26.6382C17.7146 27.2752 19.0745 27.57 20.4387 27.491C21.8028 27.4119 23.1195 26.9618 24.2467 26.1894C25.3737 25.415 26.2676 24.3472 26.8316 23.1015C27.3956 21.8558 27.6083 20.4797 27.4467 19.1219C27.403 18.7924 27.448 18.4572 27.5769 18.1508C27.7058 17.8444 27.914 17.578 28.1801 17.3788C28.4462 17.1797 28.7606 17.0551 29.0909 17.0178C29.4212 16.9805 29.7555 17.032 30.0592 17.1669C30.363 17.3 30.626 17.5112 30.8214 17.7791C31.0168 18.047 31.1377 18.362 31.1717 18.6919C31.4434 21.0121 30.986 23.3594 29.863 25.4079C28.7401 27.4564 27.0073 29.1045 24.9051 30.1234C22.8029 31.1424 20.4357 31.4817 18.132 31.0942C15.8282 30.7067 13.7023 29.6116 12.0492 27.961C10.396 26.3104 9.29775 24.1861 8.90675 21.8829C8.51575 19.5798 8.85144 17.2121 9.86721 15.1084C10.883 13.0046 12.5284 11.2693 14.5752 10.1433C16.622 9.0172 18.9686 8.55623 21.2892 8.82435C21.5377 8.84741 21.7791 8.91984 21.9993 9.03739C22.2194 9.15495 22.4138 9.31526 22.5712 9.50894C22.7286 9.70262 22.8457 9.92577 22.9157 10.1653C22.9857 10.4048 23.0072 10.6559 22.9789 10.9039C22.9506 11.1518 22.8731 11.3916 22.751 11.6092C22.6288 11.8268 22.4644 12.0179 22.2675 12.1711C22.0705 12.3244 21.8449 12.4368 21.604 12.5017C21.363 12.5667 21.1115 12.5829 20.8642 12.5494C19.8134 12.4273 18.7486 12.529 17.7398 12.8477C16.7311 13.1664 15.8011 13.6949 15.0111 14.3985C14.2211 15.1021 13.5889 15.9649 13.156 16.9302C12.723 17.8955 12.4992 18.9414 12.4992 19.9994Z"
                        fill="#2563EB"
                      />
                    </svg>
                  </span>
                  <span className="font-semibold text-[#000000] text-lg">
                    Unlock access to
                  </span>
                </div>

                <ul className="pl-0">
                  {[
                    `${openings}+ job openings`,
                    "Expert career guidance",
                    "Resume & Interview Support",
                    "Direct connections with top tech companies",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 mb-2 text-[#000000] text-base font-normal"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M2 12L4.5 9.5L9.5 14.5L19.5 4.5L22 7L9.5 19.5L2 12Z"
                          fill="#2061EE"
                          stroke="#2061EE"
                          stroke-width="0.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>{" "}
                      {item}
                    </li>
                  ))}
                </ul>

                <span className="text-[#BD0202] text-base font-medium flex mb-4">
                  <div className="pt-1.5 pr-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="11"
                      height="11"
                      viewBox="0 0 11 11"
                      fill="none"
                    >
                      <path
                        d="M9.192 2.346L10.362 4.426L6.8 5.752L10.362 7.078L9.166 9.21L6.202 6.87L6.748 10.64H4.356L4.85 6.87L1.886 9.262L0.638 7.052L4.174 5.726L0.638 4.452L1.834 2.32L4.876 4.66L4.356 0.863998H6.774L6.202 4.66L9.192 2.346Z"
                        fill="#CD4141"
                      />
                    </svg>
                  </div>
                  Complete Your registration now to start applying
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* <hr
          className="border border-[#CFCDCD] w-full mx-auto"
          // style={{ marginLeft: 0, marginRight: 0 }}
        /> */}
        {/* Footer */}
        <div
          className="flex flex-row md:flex-row gap-4 md:gap-5 pb-4 px-6 w-full justify-end md:pr-7"
          style={{
            // paddingLeft: 0,
            // paddingRight: 0,
            marginLeft: 0,
            marginRight: 0,
          }}
        >
          <button
            className="bg-[#E52D2D] text-[12px] hover:bg-[#c41f1f] text-white w-fit cursor-pointer md:w-auto px-6 py-3 rounded-lg font-semibold md:text-base transition"
            onClick={onClose}
            type="button"
          >
            Cancel
          </button>
          <button
            className="bg-[#2563EB] hover:bg-blue-800 text-[12px] text-white cursor-pointer w-full md:w-auto sm:w-fit px-6 py-3 rounded-lg font-semibold md:text-base transition"
            onClick={() => setShowPremium(true)}
            type="button"
          >
            Complete Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegistrationRequiredModal;
