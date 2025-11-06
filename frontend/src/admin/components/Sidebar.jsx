import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/CRTD-logo.svg";
import { useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../config/axiosConfig";

const navItems = [
  {
    name: "Dashboard", icon: (<svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path d="M9.20142 5.6771V0.15625H16.5625V5.6771H9.20142ZM0 9.35767V0.15625H7.36113V9.35767H0ZM9.20142 16.7188V7.51738H16.5625V16.7188H9.20142ZM0 16.7188V11.1979H7.36113V16.7188H0ZM1.84028 7.51738H5.52085V1.99653H1.84028V7.51738ZM11.0417 14.8785H14.7223V9.35767H11.0417V14.8785ZM11.0417 3.83682H14.7223V1.99653H11.0417V3.83682ZM1.84028 14.8785H5.52085V13.0382H1.84028V14.8785Z" fill="currentColor" />
    </svg>), to: "/admin/dashboard"
  },
  //new added
  {
    name: "Reference Code", icon: (<svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="20" height="20" viewBox="0 0 640 640">
      <path d="M320 64C337.7 64 352 78.3 352 96L352 264.6L496 181.5C511.3 172.7 530.9 177.9 539.7 193.2C548.5 208.5 543.3 228.1 528 236.9L384 320L528 403.1C543.3 411.9 548.6 431.5 539.7 446.8C530.8 462.1 511.3 467.4 496 458.5L352 375.4L352 544C352 561.7 337.7 576 320 576C302.3 576 288 561.7 288 544L288 375.4L144 458.5C128.7 467.3 109.1 462.1 100.3 446.8C91.5 431.5 96.7 412 112 403.1L256 320L112 236.9C96.7 228 91.5 208.5 100.3 193.1C109.1 177.7 128.7 172.6 144 181.4L288 264.6L288 96C288 78.3 302.3 64 320 64z" fill="currentColor" />
    </svg>), to: "/admin/referenceCode"
  },
  {
    name: "Analytics", icon: (<svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="18" height="16" viewBox="0 0 18 16" fill="none">
      <path d="M9.09753 11.0463V14.8802M12.1647 9.51276V14.8802M15.2318 6.44562V14.8802M16.7654 1.07812L10.1358 7.70775C10.1001 7.74345 10.0578 7.77178 10.0113 7.7911C9.96468 7.81043 9.91475 7.82038 9.86432 7.82038C9.81389 7.82038 9.76396 7.81043 9.71738 7.7911C9.6708 7.77178 9.62849 7.74345 9.59288 7.70775L7.06862 5.18349C6.99673 5.11162 6.89923 5.07124 6.79756 5.07124C6.6959 5.07124 6.5984 5.11162 6.52651 5.18349L1.42969 10.2795M2.96326 12.5799V14.8802M6.0304 9.51276V14.8802" stroke="currentColor" stroke-width="1.84028" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" />
    </svg>), to: "/admin/analytics"
  },
  {
    name: "User Management", icon: (<svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M7.96094 7.83594C6.92969 7.83594 6.04687 7.46875 5.3125 6.73437C4.57812 6 4.21094 5.11719 4.21094 4.08594C4.21094 3.05469 4.57812 2.17187 5.3125 1.4375C6.04687 0.703125 6.92969 0.335937 7.96094 0.335938C8.99219 0.335938 9.875 0.703125 10.6094 1.4375C11.3437 2.17187 11.7109 3.05469 11.7109 4.08594C11.7109 5.11719 11.3437 6 10.6094 6.73437C9.875 7.46875 8.99219 7.83594 7.96094 7.83594ZM0.460938 13.4609V12.7109C0.460938 12.1797 0.597813 11.6916 0.871563 11.2466C1.14531 10.8016 1.50844 10.4616 1.96094 10.2266C2.92969 9.74219 3.91406 9.37906 4.91406 9.13719C5.91406 8.89531 6.92969 8.77406 7.96094 8.77344C8.99219 8.77281 10.0078 8.89406 11.0078 9.13719C12.0078 9.38031 12.9922 9.74344 13.9609 10.2266C14.4141 10.4609 14.7775 10.8009 15.0512 11.2466C15.325 11.6922 15.4616 12.1803 15.4609 12.7109V13.4609C15.4609 13.9766 15.2775 14.4181 14.9106 14.7856C14.5437 15.1531 14.1022 15.3366 13.5859 15.3359H2.33594C1.82031 15.3359 1.37906 15.1525 1.01219 14.7856C0.645312 14.4187 0.461562 13.9772 0.460938 13.4609ZM2.33594 13.4609H13.5859V12.7109C13.5859 12.5391 13.5431 12.3828 13.4575 12.2422C13.3719 12.1016 13.2584 11.9922 13.1172 11.9141C12.2734 11.4922 11.4219 11.1759 10.5625 10.9653C9.70312 10.7547 8.83594 10.6491 7.96094 10.6484C7.08594 10.6478 6.21875 10.7534 5.35937 10.9653C4.5 11.1772 3.64844 11.4934 2.80469 11.9141C2.66406 11.9922 2.55062 12.1016 2.46437 12.2422C2.37812 12.3828 2.33531 12.5391 2.33594 12.7109V13.4609ZM7.96094 5.96094C8.47656 5.96094 8.91812 5.7775 9.28562 5.41062C9.65312 5.04375 9.83656 4.60219 9.83594 4.08594C9.83531 3.56969 9.65187 3.12844 9.28562 2.76219C8.91937 2.39594 8.47781 2.21219 7.96094 2.21094C7.44406 2.20969 7.00281 2.39344 6.63719 2.76219C6.27156 3.13094 6.08781 3.57219 6.08594 4.08594C6.08406 4.59969 6.26781 5.04125 6.63719 5.41062C7.00656 5.78 7.44781 5.96344 7.96094 5.96094Z" fill="currentColor" />
    </svg>), to: "/admin/users"
  },
  {
    name: "Web Update", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="20" className="text-inherit" height="15" viewBox="0 0 20 15" fill="none">
      <path d="M15.9997 5.60401L15.3261 5.4367L15.2865 5.2348C14.7337 2.46122 12.2946 0.460938 9.46552 0.460938C6.55034 0.460938 4.0623 2.57012 3.58187 5.44597L3.41456 6.44482L3.09865 6.54946C1.50295 7.0813 0.429688 8.57275 0.429688 10.2543V10.2567C0.429688 11.3809 0.875625 12.4588 1.6724 13.2556C2.46681 14.05 3.5469 14.4983 4.6713 14.4983C5.07311 14.4983 5.3984 14.1707 5.3984 13.7712C5.3984 13.367 5.07313 13.0441 4.6713 13.0441C3.93267 13.0441 3.2218 12.7491 2.69919 12.2241C2.17652 11.6991 1.88153 10.9929 1.88153 10.252V10.2543C1.88153 9.19982 2.55746 8.26363 3.55866 7.92687C3.7004 7.8804 3.83277 7.83628 3.94192 7.79918C4.4111 7.64357 4.75256 7.24175 4.83398 6.7562C4.87811 6.50063 4.93844 6.1244 5.01283 5.68529C5.3752 3.50874 7.25909 1.91286 9.46588 1.91286C11.603 1.91286 13.4449 3.42266 13.8631 5.52032C13.8863 5.62712 13.9049 5.72474 13.9211 5.8083C14.0185 6.30556 14.3949 6.69802 14.885 6.82122C15.0824 6.87002 15.3497 6.93738 15.6492 7.01176C16.943 7.33469 17.8489 8.49833 17.8489 9.83182V9.83416C17.8489 11.6089 16.411 13.0467 14.6388 13.0467C14.237 13.0467 13.9117 13.3696 13.9117 13.7738C13.9117 14.1732 14.237 14.5009 14.6388 14.5009C17.2125 14.5009 19.3006 12.4149 19.3006 9.83674V9.83188C19.303 7.83183 17.9417 6.0897 15.9998 5.60415L15.9997 5.60401Z" fill="currentColor" />
      <path d="M11.0676 9.10591C10.4056 8.44386 9.33248 8.44386 8.67279 9.10591C7.95491 9.8236 6.93513 10.8412 6.93513 10.8412C6.65183 11.1245 6.65183 11.5845 6.93513 11.868C7.21843 12.1513 7.67841 12.1513 7.96192 11.868L9.14432 10.6878V14.1C9.14432 14.4995 9.46959 14.8271 9.87142 14.8271C10.2732 14.8273 10.5962 14.4974 10.5962 14.0979V10.6878L11.7739 11.8679C12.0572 12.1512 12.5171 12.1512 12.8007 11.8679C13.084 11.5846 13.084 11.1246 12.8007 10.8411C12.8028 10.8413 11.7831 9.82369 11.0677 9.10595L11.0676 9.10591Z" fill="currentColor" />
    </svg>), to: "/admin/web-update"
  },
  {
  name: "Career Guidance Update", 
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-inherit"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <circle cx="12" cy="15" r="3"/>
      <line x1="12" y1="12" x2="12" y2="18"/>
      <line x1="9" y1="15" x2="15" y2="15"/>
    </svg>
  ), 
  to: "/admin/careerguidanceupdate"
},

  {
    name: "Tickets Raised", icon: (<svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="18" height="13" viewBox="0 0 18 13" fill="none">
      <path d="M9.97369 1.21094V2.74451M9.97369 10.4124V11.9459M9.97369 5.81165V7.34521M1.53906 4.27808C2.14915 4.27808 2.73426 4.52043 3.16566 4.95183C3.59706 5.38323 3.83942 5.96834 3.83942 6.57843C3.83942 7.18852 3.59706 7.77363 3.16566 8.20503C2.73426 8.63643 2.14915 8.87878 1.53906 8.87878V10.4124C1.53906 10.8191 1.70063 11.2092 1.98823 11.4968C2.27583 11.7844 2.6659 11.9459 3.07263 11.9459H15.3412C15.7479 11.9459 16.138 11.7844 16.4256 11.4968C16.7132 11.2092 16.8748 10.8191 16.8748 10.4124V8.87878C16.2647 8.87878 15.6796 8.63643 15.2482 8.20503C14.8168 7.77363 14.5744 7.18852 14.5744 6.57843C14.5744 5.96834 14.8168 5.38323 15.2482 4.95183C15.6796 4.52043 16.2647 4.27808 16.8748 4.27808V2.74451C16.8748 2.33778 16.7132 1.94771 16.4256 1.66011C16.138 1.37251 15.7479 1.21094 15.3412 1.21094H3.07263C2.6659 1.21094 2.27583 1.37251 1.98823 1.66011C1.70063 1.94771 1.53906 2.33778 1.53906 2.74451V4.27808Z" stroke="currentColor" stroke-width="1.84028" stroke-linecap="round" stroke-linejoin="round" />
    </svg>), to: "/admin/ticket"
  },
  {
    name: "Job Management", icon: <svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="18" height="19" viewBox="0 0 18 19" fill="none">
      <path d="M16.0713 4.55469H1.9939C1.13366 4.55469 0.429688 5.36601 0.429688 6.35783V16.2748C0.429688 17.2664 1.13351 18.0779 1.9939 18.0779H16.0713C16.9316 18.0779 17.6355 17.2666 17.6355 16.2748L17.6353 6.35783C17.6353 5.36595 16.9316 4.55469 16.0713 4.55469ZM16.0713 16.2742H1.9939V11.7666H16.0713V16.2742ZM1.9939 9.9635V6.35741H16.0713V9.9635H1.9939Z" fill="currentColor" />
      <path d="M6.68531 2.74845H11.3779V3.6499H12.9421V2.74845C12.9421 1.75681 12.2382 0.945312 11.3779 0.945312H6.68531C5.82507 0.945312 5.12109 1.75663 5.12109 2.74845V3.6499H6.68531V2.74845Z" fill="currentColor" />
      <path d="M7.47266 12.6641H10.6009V14.4672H7.47266V12.6641Z" fill="currentColor" />
    </svg>, to: "/admin/jobmanagement"
  },
  {
    name: "Applications", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" className="text-inherit" height="19" viewBox="0 0 12 14" fill="none">
      <path d="M11 5H7V1H1V13H11V5ZM10.586 4L8 1.414V4H10.586ZM0.5 0H8L12 4V13.5C12 13.6326 11.9473 13.7598 11.8536 13.8536C11.7598 13.9473 11.6326 14 11.5 14H0.5C0.367392 14 0.240215 13.9473 0.146447 13.8536C0.0526785 13.7598 0 13.6326 0 13.5V0.5C0 0.367392 0.0526785 0.240215 0.146447 0.146447C0.240215 0.0526784 0.367392 0 0.5 0ZM3 7H9V8H3V7ZM3 4H5.5V5H3V4ZM3 10H9V11H3V10Z" fill="currentColor" />
    </svg>, to: "/admin/applications"
  },
  {
    name: "Payment", icon: <svg xmlns="http://www.w3.org/2000/svg" width="19" height="14" className="text-inherit" viewBox="0 0 19 14" fill="none">
      <path d="M15.5677 1.80469H3.29919C2.45223 1.80469 1.76562 2.49129 1.76562 3.33826V11.0061C1.76562 11.8531 2.45223 12.5397 3.29919 12.5397H15.5677C16.4147 12.5397 17.1013 11.8531 17.1013 11.0061V3.33826C17.1013 2.49129 16.4147 1.80469 15.5677 1.80469Z" stroke="currentColor" stroke-width="1.84028" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M1.76562 5.64062H17.1013" stroke="currentColor" stroke-width="1.47223" stroke-linecap="round" stroke-linejoin="round" />
    </svg>, to: "/admin/PaymentDashboard"
  },
  // {
  //   name: "Notification", icon: <svg xmlns="http://www.w3.org/2000/svg" width="17" className="text-inherit" height="18" viewBox="0 0 17 18" fill="none">
  //     <path d="M6.71875 15.6112C6.71875 16.676 7.58527 17.5425 8.65005 17.5425C9.71488 17.5425 10.5814 16.6759 10.5814 15.6112L10.5816 14.7812H6.71895L6.71875 15.6112Z" fill="currentColor" />
  //     <path d="M15.2231 12.4206C12.848 10.2074 13.7667 7.04386 13.8086 6.90813L13.8191 6.8715C13.9913 6.21909 13.986 5.62396 13.986 5.56651C13.986 2.6226 11.5901 0.226562 8.6461 0.226562C5.70208 0.226562 3.30614 2.62249 3.30614 5.55615C3.30614 5.62394 3.30615 6.21909 3.47309 6.8715L3.48362 6.90813C3.5253 7.04391 4.44401 10.207 2.06911 12.4253L0.320312 12.4255V14.0854L8.64572 14.0852H16.9711V12.4253L15.2223 12.4255L15.2231 12.4206ZM4.23546 12.4206C5.98929 9.76885 5.16975 6.76204 5.07588 6.43879C4.9662 6.00554 4.9662 5.57755 4.9662 5.56703C4.9662 3.53658 6.61564 1.88693 8.6463 1.88693C10.6768 1.88693 12.3264 3.53637 12.3264 5.57211C12.3264 5.57737 12.3264 6.0001 12.2167 6.43863C12.1228 6.76221 11.3033 9.76885 13.0571 12.4204L8.64629 12.4206L4.23546 12.4206Z" fill="currentColor" />
  //   </svg>, to: "/admin/notification"
  // },
  {
    name: "Roles & Permission", icon: <div className="ml-2.5"><svg xmlns="http://www.w3.org/2000/svg" width="27" className="text-inherit" height="19" viewBox="0 0 27 19" fill="none">
      <path d="M18.8131 12.4913V3.86501H20.277V12.4913H18.8131ZM15.2319 8.9101V7.44624H23.8582V8.9101H15.2319Z" fill="currentColor" />
      <path d="M7.88876 10.9591C6.86744 10.9591 5.99312 10.5954 5.26581 9.86811C4.5385 9.14081 4.17485 8.26649 4.17485 7.24516C4.17485 6.22384 4.5385 5.34952 5.26581 4.62221C5.99312 3.8949 6.86744 3.53125 7.88876 3.53125C8.91009 3.53125 9.78441 3.8949 10.5117 4.62221C11.239 5.34952 11.6027 6.22384 11.6027 7.24516C11.6027 8.26649 11.239 9.14081 10.5117 9.86811C9.78441 10.5954 8.91009 10.9591 7.88876 10.9591ZM0.460938 16.5299V15.7872C0.460938 15.261 0.596496 14.7776 0.867611 14.3369C1.13873 13.8962 1.49836 13.5594 1.9465 13.3267C2.90593 12.847 3.88083 12.4874 4.87121 12.2478C5.86159 12.0083 6.86744 11.8882 7.88876 11.8876C8.91009 11.8869 9.91594 12.007 10.9063 12.2478C11.8967 12.4886 12.8716 12.8482 13.831 13.3267C14.2798 13.5588 14.6397 13.8955 14.9108 14.3369C15.182 14.7782 15.3172 15.2616 15.3166 15.7872V16.5299C15.3166 17.0406 15.1349 17.4779 14.7716 17.8419C14.4082 18.2058 13.9709 18.3875 13.4596 18.3869H2.31789C1.80723 18.3869 1.37023 18.2052 1.00688 17.8419C0.643538 17.4785 0.461556 17.0412 0.460938 16.5299ZM2.31789 16.5299H13.4596V15.7872C13.4596 15.6169 13.4172 15.4622 13.3324 15.3229C13.2476 15.1837 13.1353 15.0753 12.9954 14.998C12.1598 14.5801 11.3164 14.2669 10.4653 14.0583C9.61418 13.8497 8.75534 13.7451 7.88876 13.7445C7.02218 13.7439 6.16334 13.8485 5.31224 14.0583C4.46113 14.2682 3.61776 14.5814 2.78213 14.998C2.64286 15.0753 2.53052 15.1837 2.4451 15.3229C2.35968 15.4622 2.31727 15.6169 2.31789 15.7872V16.5299ZM7.88876 9.10212C8.39943 9.10212 8.83674 8.92045 9.2007 8.5571C9.56467 8.19376 9.74634 7.75644 9.74572 7.24516C9.7451 6.73388 9.56343 6.29688 9.2007 5.93415C8.83798 5.57143 8.40066 5.38944 7.88876 5.38821C7.37686 5.38697 6.93986 5.56895 6.57775 5.93415C6.21565 6.29935 6.03366 6.73636 6.03181 7.24516C6.02995 7.75397 6.21193 8.19128 6.57775 8.5571C6.94357 8.92292 7.38058 9.1046 7.88876 9.10212Z" fill="currentColor" />
    </svg></div>, to: "/admin/roles"
  },

  {
    name: "Membership Plan",  icon: <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" className="text-inherit" viewBox="0 0 17 18" fill="none">
      <path d="M15.5065 6.42857H10.1732V1.28571H2.17318V16.7143H15.5065V6.42857ZM14.9545 5.14286L11.5065 1.818V5.14286H14.9545ZM1.50651 0H11.5065L16.8398 5.14286V17.3571C16.8398 17.5276 16.7696 17.6912 16.6446 17.8117C16.5196 17.9323 16.35 18 16.1732 18H1.50651C1.3297 18 1.16013 17.9323 1.03511 17.8117C0.910082 17.6912 0.839844 17.5276 0.839844 17.3571V0.642857C0.839844 0.472361 0.910082 0.308848 1.03511 0.188288C1.16013 0.0677294 1.3297 0 1.50651 0ZM4.83984 9H12.8398V10.2857H4.83984V9ZM4.83984 5.14286H8.17318V6.42857H4.83984V5.14286ZM4.83984 12.8571H12.8398V14.1429H4.83984V12.8571Z" fill="currentColor" />
    </svg>, to: "/admin/membership"
  },


  {
    name: "Email and whatsapp ", icon: <svg xmlns="http://www.w3.org/2000/svg" className="text-inherit" width="20" height="20" viewBox="0 0 17 18" fill="none">
      <path d="M16.0681 14.3182C16.1005 14.0464 16.1005 13.7718 16.0681 13.5L16.9236 12.8291C17.0051 12.7718 17.0214 12.6818 16.9725 12.5673L16.1577 11.16C16.1088 11.07 16.0029 11.0455 15.9132 11.07L14.8947 11.4545C14.6666 11.3155 14.4629 11.1764 14.2103 11.0782L14.0555 9.99C14.0477 9.9416 14.0228 9.89762 13.9854 9.86609C13.948 9.83455 13.9006 9.81755 13.8518 9.81818H12.2222C12.1244 9.81818 12.0347 9.89182 12.0185 9.99L11.8718 11.0782C11.611 11.1764 11.4073 11.3155 11.1792 11.4545L10.1851 11.07C10.0792 11.0455 9.96513 11.07 9.91624 11.16L9.10143 12.5673C9.05254 12.6818 9.07699 12.7718 9.15032 12.8291L10.014 13.5C9.99772 13.6391 9.98143 13.7782 9.98143 13.9091C9.98143 14.04 9.99772 14.1791 10.014 14.3182L9.15032 14.9891C9.07699 15.0464 9.05254 15.1609 9.10143 15.2509L9.91624 16.6664C9.96513 16.7727 10.0792 16.7727 10.1851 16.7727L11.1792 16.3391C11.4073 16.5027 11.611 16.6418 11.8718 16.7482L12.0185 17.8282C12.0347 17.9264 12.1244 18 12.2222 18H13.8518C13.9577 18 14.0392 17.9264 14.0555 17.8282L14.2103 16.7482C14.4629 16.6418 14.6666 16.5027 14.8947 16.3391L15.9132 16.7727C16.0029 16.7727 16.1088 16.7727 16.1577 16.6664L16.9725 15.2509C17.0214 15.1609 17.0051 15.0464 16.9236 14.9891L16.0681 14.3182ZM13.037 15.3409C12.2547 15.3409 11.611 14.7027 11.611 13.9091C11.611 13.1155 12.2547 12.4773 13.037 12.4773C13.8192 12.4773 14.4629 13.1155 14.4629 13.9091C14.4629 14.7027 13.8273 15.3409 13.037 15.3409ZM7.39848 14.7273H0V13.9091L1.62962 12.2727V7.36364C1.62962 4.82727 3.25924 2.61818 5.70367 1.88182V1.63636C5.70367 0.736364 6.437 0 7.33329 0C8.22958 0 8.96291 0.736364 8.96291 1.63636V1.88182C11.4073 2.61818 13.037 4.82727 13.037 7.36364V8.18182C12.4747 8.18182 11.9207 8.27182 11.4073 8.41909V7.36364C11.4073 5.07273 9.61476 3.27273 7.33329 3.27273C5.05182 3.27273 3.25924 5.07273 3.25924 7.36364V13.0909H7.39848C7.35774 13.3609 7.33329 13.6309 7.33329 13.9091C7.33329 14.1873 7.35774 14.4573 7.39848 14.7273ZM7.57774 15.5455C7.7407 16.0364 7.93625 16.5027 8.19699 16.9282C7.9444 17.0836 7.65107 17.1818 7.33329 17.1818C6.437 17.1818 5.70367 16.4455 5.70367 15.5455H7.57774Z" fill="currentColor" />
    </svg>, to: "/admin/EmailwhatsappNotifications"
  },


  // { name: "Settings", icon: <Settings size = {18} /> , to:"/admin/settings"},

  {
    name: "Contact Inquiry", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" className="text-inherit" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 0C3.5888 0 0 3.5888 0 8V11.3144C0 12.1336 0.7176 12.8 1.6 12.8H2.4C2.61217 12.8 2.81566 12.7157 2.96569 12.5657C3.11571 12.4157 3.2 12.2122 3.2 12V7.8856C3.2 7.67343 3.11571 7.46994 2.96569 7.31991C2.81566 7.16989 2.61217 7.0856 2.4 7.0856H1.6736C2.1184 3.9896 4.7824 1.6 8 1.6C11.2176 1.6 13.8816 3.9896 14.3264 7.0856H13.6C13.3878 7.0856 13.1843 7.16989 13.0343 7.31991C12.8843 7.46994 12.8 7.67343 12.8 7.8856V12.8C12.8 13.6824 12.0824 14.4 11.2 14.4H9.6V13.6H6.4V16H11.2C12.9648 16 14.4 14.5648 14.4 12.8C15.2824 12.8 16 12.1336 16 11.3144V8C16 3.5888 12.4112 0 8 0Z" fill="currentColor" />
    </svg>, to: "/admin/contact"
  },

];

const Sidebar = ({ onItemClick, isCollapsed, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [filteredNav, setFilteredNav] = useState(navItems);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [render , setrender] = useState(true)
  const [subadminPresent , setsubadminPresent] = useState(false)
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Helper to get a clean key for onItemClick
  const getNavKey = (name) => {
    // Use a switch for more control if needed
    switch (name) {
      case "Dashboard":
        return "dashboard";
      //new added
      case "Reference Code":
        return "referencecode";
      case "Analytics":
        return "analytics";
      case "Payment":
        return "payment";
      case "Tickets Raised":
        return "ticketsraised";
      case "Email / WhatsApp Notifications":
        return "emailwhatsappnotifications";
      case "Email and whatsapp ":
        return "emailwhatsappnotifications";
      case "User Management":
        return "usermanagement";
      case "Web Update":
        return "webupdate";
      case "Career Guidance Update":
        return "careerguidanceupdate";  
      case "Job Management":
        return "jobmanagement";
      case "Applications":
        return "applications";
      case "Notification":
        return "notification";
      case "Roles & Permission":
        return "rolespermission";
      case "Membership Plan":
        return "membership";

      case "Contact Inquiry":
        return "contactinquiry";

      case "Settings":
        return "settings";

      // Add more cases for other nav items if you want to handle them
      default:
        return name.toLowerCase().replace(/ /g, "").replace(/&/g, "").replace(/\//g, "");
    }
  };



  const handleSignOut = () => {
    setShowSignOutModal(true);
  };

  const confirmSignOut = async () => {
    setrender(!render)

    if(subadminPresent){

      //subadmin

      try {
        console.log("SubAdmin logout initiated");
        const subAdminToken = localStorage.getItem("subAdmintoken");
        console.log("SubAdmin Token:", subAdminToken?.substring(0, 20) + '...');

        const response = await axiosInstance.post("/api/subAdminAuth/logOutSubAdmin");

        if (response.data.success) {
          console.log("✅ SubAdmin logged out successfully");
          localStorage.removeItem("subAdminAuth");
          localStorage.removeItem("subAdmintoken");
          localStorage.removeItem("subAdminData");
          localStorage.removeItem("refreshToken");
          navigate("/admin/signin", { replace: true });
        } else {
          console.error("❌ Logout failed:", response.data.message);
          toast.error(response.data.message || "Logout failed");
        }
      } catch (error) {
        console.error("❌ Error logging out SubAdmin:", error);
        toast.error(error.response?.data?.message || "Logout failed");
      }
      
    } else {
      console.log("Admin logout initiated");

      //admin
      try {
        const response = await axiosInstance.post("/api/admin/logOutAdmin");

        if (response.data.success) {
          console.log("✅ Admin logged out successfully");
          localStorage.removeItem("adminAuth");
          localStorage.removeItem("adminToken");
          localStorage.removeItem("refreshToken");
          navigate("/admin/signin", { replace: true });
        } else {
          console.error("❌ Logout failed:", response.data.message);
          toast.error(response.data.message || "Logout failed");
        }
      } catch (error) {
        console.error("❌ Error logging out Admin:", error);
        toast.error(error.response?.data?.message || "Logout failed");
      }

    }
    
    setShowSignOutModal(false);
  };

  const handleChangePassword = async () => {
    // Basic validation
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long");
      return;
    }

    setPasswordLoading(true);

    try {
      if (subadminPresent) {
        // SubAdmin password change
        const response = await axiosInstance.post("/api/subAdminAuth/change-subAdmin-password", {
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
          confirmPassword: passwordForm.confirmPassword,
        });

        if (response.data.success) {
          toast.success("Password changed successfully");
          setShowChangePasswordModal(false);
          setPasswordForm({
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          });
        } else {
          toast.error(response.data.message || "Failed to change password");
        }
      } else {
        // Admin password change
        const response = await axiosInstance.post("/api/admin/change-admin-password", {
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
          confirmPassword: passwordForm.confirmPassword,
        });

        if (response.data.success) {
          toast.success("Password changed successfully");
          setShowChangePasswordModal(false);
          setPasswordForm({
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          });
        } else {
          toast.error(response.data.message || "Failed to change password");
        }
      }
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error(error.response?.data?.message || "An error occurred while changing password");
    } finally {
      setPasswordLoading(false);
    }
  };


useEffect(() => {
  const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
    if(subAdminData){
      setsubadminPresent(true)
    }

  if (subAdminData && subAdminData.moduleAccess) {
    // normalize moduleAccess keys
    const normalizedAccess = {};
    Object.keys(subAdminData.moduleAccess).forEach((key) => {
      const normalizedKey = key.toLowerCase().replace(/\s+/g, ""); // remove spaces
      normalizedAccess[normalizedKey] = subAdminData.moduleAccess[key];
    });


    console.log("nor",normalizedAccess);
    
    // filter navItems
    const filtered = navItems.filter((item) => {
      const itemName = item.name
        ? item.name.toLowerCase().replace(/\s+/g, "")
        : "";

      const access = normalizedAccess[itemName];
      // Show if either view or edit is true
      return access && (access.view || access.edit);
    });

    
    

    setFilteredNav(filtered);
  }
}, [render]);


  


  return (
    <aside className={`bg-white border-r border-gray-200 flex flex-col justify-between font-sans transition-all duration-300 ${isCollapsed ? '50' : 'auto'}`}>
      <div>
        {/* Logo and Toggle Button */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 h-[110px]">
          {!isCollapsed && (
            <div className="flex items-center cursor-pointer" onClick={() => navigate("/admin/dashboard")}>
              <img src={logo} alt="Logo" className="h-14 w-auto mr-2" />
              <div>
                <h1 className="text-lg font-bold text-gray-900 leading-tight">CRTD</h1>
                <p className="text-lg text-[#131313]">Technologies</p>
              </div>
            </div>
          )}

          {isCollapsed && (
            <div className="flex justify-center w-full cursor-pointer" onClick={() => navigate("/admin/dashboard")}>
              <img src={logo} alt="Logo" className="h-8 w-auto" />
            </div>
          )}

          <button
            onClick={toggleSidebar}
            className="p-1 rounded-xl bg-[#F4F4F4] hover:bg-gray-200 transition-colors cursor-pointer"
          >
            {isCollapsed ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 p-4 overflow-y-auto overflow-x-hidden">
        <nav className="flex flex-col gap-1">
          {filteredNav.map(({ name, icon, to }) => {
            const isActive = location.pathname === to;
            return (
              <div
                key={name}
                className="relative"
                onMouseEnter={() => setHoveredItem(name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <Link
                  to={to}
                  className={`flex items-center gap-4 p-4 h-[58px] rounded-lg text-sm font-medium transition-all
              ${isCollapsed ? 'w-auto justify-center' : 'w-[254px]'}
              ${isActive
                      ? "bg-gradient-to-r from-[#1D44B5] via-[#3073F1] to-[#0EA5E9] text-white"
                      : "text-gray-700 hover:bg-gray-100"}`}
                  onClick={() => {
                    const key = getNavKey(name);
                    onItemClick && onItemClick(key);
                  }}
                >
                  <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    {icon}
                  </div>
                  {!isCollapsed && (
                    <span className="truncate flex-1">{name}</span>
                  )}
                </Link>

                {/* Tooltip for collapsed state */}
                {/* {isCollapsed && hoveredItem === name && (
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-md shadow-lg z-50">
                    {name}
                  </div>
                )} */}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 p-4 space-y-2">
        {/* Change Password Button */}
        <button
          className={`flex items-center gap-3 w-full p-3 text-sm text-blue-600 font-medium rounded-lg cursor-pointer hover:bg-blue-50 transition-colors ${isCollapsed ? 'justify-center' : ''}`}
          onClick={() => setShowChangePasswordModal(true)}
          onMouseEnter={() => setHoveredItem("Change Password")}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <circle cx="12" cy="16" r="1"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>

          {!isCollapsed && <span>Change Password</span>}
        </button>

        {/* Tooltip for Change Password when collapsed */}
        {isCollapsed && hoveredItem === "Change Password" && (
          <div className="absolute left-full bottom-16 transform -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-md shadow-lg z-50">
            Change Password
          </div>
        )}

        {/* Sign Out Button */}
        <button
          className={`flex items-center gap-3 w-full p-3 text-sm text-red-600 font-medium rounded-lg cursor-pointer hover:bg-red-50 transition-colors ${isCollapsed ? 'justify-center' : ''}`}
          onClick={handleSignOut}
          onMouseEnter={() => setHoveredItem("Sign Out")}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="20" viewBox="0 0 16 20" fill="none">
            <path d="M0.652344 10.0452C0.652344 10.2892 0.749287 10.5232 0.921847 10.6958C1.09441 10.8684 1.32845 10.9653 1.57249 10.9653H8.55636L6.44003 13.0724C6.35379 13.158 6.28534 13.2597 6.23862 13.3719C6.19191 13.484 6.16786 13.6043 6.16786 13.7257C6.16786 13.8472 6.19191 13.9675 6.23862 14.0796C6.28534 14.1917 6.35379 14.2935 6.44003 14.379C6.52557 14.4653 6.62734 14.5337 6.73947 14.5804C6.8516 14.6272 6.97187 14.6512 7.09334 14.6512C7.2148 14.6512 7.33507 14.6272 7.4472 14.5804C7.55933 14.5337 7.6611 14.4653 7.74664 14.379L11.4272 10.6985C11.511 10.611 11.5766 10.5078 11.6204 10.3948C11.7125 10.1708 11.7125 9.91953 11.6204 9.69551C11.5766 9.58256 11.511 9.47937 11.4272 9.39187L7.74664 5.7113C7.66084 5.62551 7.55899 5.55745 7.4469 5.51102C7.33481 5.46459 7.21466 5.44069 7.09334 5.44069C6.97201 5.44069 6.85186 5.46459 6.73977 5.51102C6.62768 5.55745 6.52583 5.62551 6.44003 5.7113C6.35424 5.79709 6.28619 5.89894 6.23976 6.01104C6.19333 6.12313 6.16943 6.24327 6.16943 6.3646C6.16943 6.48593 6.19333 6.60607 6.23976 6.71816C6.28619 6.83026 6.35424 6.93211 6.44003 7.0179L8.55636 9.12502H1.57249C1.32845 9.12502 1.09441 9.22197 0.921847 9.39453C0.749287 9.56709 0.652344 9.80113 0.652344 10.0452ZM12.6142 0.84375H3.41277C2.68066 0.84375 1.97853 1.13458 1.46085 1.65226C0.943173 2.16994 0.652344 2.87206 0.652344 3.60418V6.3646C0.652344 6.60864 0.749287 6.84268 0.921847 7.01524C1.09441 7.1878 1.32845 7.28474 1.57249 7.28474C1.81652 7.28474 2.05056 7.1878 2.22312 7.01524C2.39568 6.84268 2.49263 6.60864 2.49263 6.3646V3.60418C2.49263 3.36014 2.58957 3.1261 2.76213 2.95354C2.93469 2.78098 3.16873 2.68403 3.41277 2.68403H12.6142C12.8582 2.68403 13.0923 2.78098 13.2648 2.95354C13.4374 3.1261 13.5343 3.36014 13.5343 3.60418V16.4862C13.5343 16.7302 13.4374 16.9642 13.2648 17.1368C13.0923 17.3094 12.8582 17.4063 12.6142 17.4063H3.41277C3.16873 17.4063 2.93469 17.3094 2.76213 17.1368C2.58957 16.9642 2.49263 16.7302 2.49263 16.4862V13.7257C2.49263 13.4817 2.39568 13.2477 2.22312 13.0751C2.05056 12.9025 1.81652 12.8056 1.57249 12.8056C1.32845 12.8056 1.09441 12.9025 0.921847 13.0751C0.749287 13.2477 0.652344 13.4817 0.652344 13.7257V16.4862C0.652344 17.2183 0.943173 17.9204 1.46085 18.4381C1.97853 18.9558 2.68066 19.2466 3.41277 19.2466H12.6142C13.3463 19.2466 14.0484 18.9558 14.5661 18.4381C15.0838 17.9204 15.3746 17.2183 15.3746 16.4862V3.60418C15.3746 2.87206 15.0838 2.16994 14.5661 1.65226C14.0484 1.13458 13.3463 0.84375 12.6142 0.84375Z" fill="#EF4444" />
          </svg>

          {!isCollapsed && <span>Sign Out</span>}
        </button>

        {/* Tooltip for Sign Out when collapsed */}
        {isCollapsed && hoveredItem === "Sign Out" && (
          <div className="absolute left-full bottom-4 transform -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-md shadow-lg z-50">
            Sign Out
          </div>
        )}
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutModal && (
        <div className="fixed inset-0 backdrop-blur-xs bg-white/20 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 max-w-md w-full shadow-2xl border border-white/20 animate-in fade-in-0 zoom-in-95 duration-300">
            {/* Header with Icon */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sign Out</h3>
              <p className="text-gray-600 leading-relaxed">
                Are you sure you want to sign out of your account?
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowSignOutModal(false)}
                className="flex-1 px-6 py-3 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={confirmSignOut}
                className="flex-1 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 cursor-pointer rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePasswordModal && (
        <div className="fixed inset-0 backdrop-blur-xs bg-white/20 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 max-w-md w-full shadow-2xl border border-white/20 animate-in fade-in-0 zoom-in-95 duration-300">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <circle cx="12" cy="16" r="1"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Change Password</h3>
              <p className="text-gray-600 leading-relaxed">
                Enter your current password and choose a new password
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter current password"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter new password"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Confirm new password"
                />
              </div>
            </div>
            
            <div className="flex gap-3 pt-6">
              <button
                onClick={() => {
                  setShowChangePasswordModal(false);
                  setPasswordForm({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                  });
                }}
                className="flex-1 px-6 py-3 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
                disabled={passwordLoading}
              >
                Cancel
              </button>
              <button
                onClick={handleChangePassword}
                disabled={passwordLoading || !passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
                className="flex-1 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 cursor-pointer rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {passwordLoading ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
