// import React, { useEffect, useState } from 'react';
// import {
//   LayoutDashboard,
//   User,
//   BookOpen,
//   Briefcase,
//   School,
//   Settings,
//   LogOut,
//   Menu,
//   X
// } from 'lucide-react';
// import { useNavigate, useLocation } from 'react-router-dom';

// const sideNavbar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [user, setUser] = useState({ name: '', email: '' });
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem('user'));
//     if (storedUser) {
//       setUser({
//         name: storedUser.username || 'User',
//         email: storedUser.email || 'user@example.com',
//       });
//     }
//   }, []);

//   const menuItems = [
//     { icon: LayoutDashboard, label: 'Dashboard', route: '/dashboard' },
//     { icon: User, label: 'Personal details', route: '/personal-details' },
//     { icon: BookOpen, label: 'Educational Info', route: '/educational-info' },
//     { icon: Briefcase, label: 'Job Board', route: '/job-board' },
//     { icon: School, label: 'Career Guidance', route: '/careerGuidance' },
//     { icon: Settings, label: 'Settings', route: '/accountsetting' },
//     { icon: Settings, label: 'notifications', route: '/notifications' },
//   ];

//   const renderMenu = () => (
//     <div className="flex flex-col h-full">
//       <div className="p-5 border-b border-gray-200">
//         <h1 className="text-xl font-bold text-blue-600">CRTD Technologies</h1>
//         <p className="text-sm text-gray-500">Connecting freshers</p>
//       </div>

//       <div className="p-4 border-b border-gray-200">
//         <div className="flex items-center space-x-3">
//           <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
//             <span className="text-gray-600 font-medium">
//               {user.name ? user.name[0].toUpperCase() : 'U'}
//             </span>
//           </div>
//           <div>
//             <h3 className="font-semibold text-gray-900">{user.name}</h3>
//             <p className="text-[10px] font-semibold text-gray-500">{user.email}</p>
//           </div>
//         </div>
//         <div className="mt-3 text-sm font-normal bg-gray-200 py-1 px-2 rounded text-gray-500">
//           <p>
//             Membership Status: <span className="text-green-600 font-semibold">Active</span>
//           </p>
//           <p>MS Id No: 8520947963</p>
//           <p>Valid till: 02-06-2026</p>
//         </div>
//       </div>

//       <nav className="flex-1 overflow-y-auto p-4">
//         <ul className="space-y-2">
//           {menuItems.map((item, index) => {
//             const isActive = location.pathname === item.route;
//             return (
//               <li key={index}>
//                 <button
//                   onClick={() => {
//                     navigate(item.route);
//                     setIsMobileMenuOpen(false);
//                   }}
//                   className={`w-full text-left font-medium flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
//                     isActive
//                       ? 'bg-green-100 text-green-700 border-l-4 border-green-600'
//                       : 'text-gray-600 hover:bg-gray-50'
//                   }`}
//                 >
//                   <item.icon size={20} />
//                   <span>{item.label}</span>
//                 </button>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>
//       <div className="p-4 border-t border-gray-200">
//         <button
//           onClick={() => {
//             localStorage.removeItem('user');
//             localStorage.removeItem('token');
//             navigate('/login');
//           }}
//           className="flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//         >
//           <LogOut size={20} />
//           <span className="font-medium">Sign Out</span>
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <div className="hidden md:flex w-64 min-h-screen bg-white border-r border-gray-200">
//         {renderMenu()}
//       </div>

    
//       <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
//         <button onClick={() => setIsMobileMenuOpen(true)}>
//           <Menu size={24} />
//         </button>
//         <h1 className="text-lg font-bold text-blue-600">CRTD</h1>
//       </div>
//       {isMobileMenuOpen && (
//         <div className="fixed inset-0 z-50 flex">
//           {/* Overlay */}
//           <div
//             className="fixed inset-0 bg-black opacity-50"
//             onClick={() => setIsMobileMenuOpen(false)}
//           ></div>

//           <div className="relative w-full max-w-xs bg-white h-full shadow-lg z-50 flex flex-col">
//             <div className="flex justify-end p-4">
//               <button onClick={() => setIsMobileMenuOpen(false)}>
//                 <X size={24} />
//               </button>
//             </div>
//             {renderMenu()}
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default sideNavbar;
