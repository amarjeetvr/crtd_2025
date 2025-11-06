// src/admin/routes.jsx

import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import ReferenceCode from "./pages/Reference Code/ReferenceCode";
import CreateJobForm from "./pages/CreateJobForm";
import Analytics from "./pages/Analytics/Analytics";
import PageNotFound from "./pages/PageNotFound";
import AdminSignIn from "./superadmin/SignIn/SignIn";
import { Navigate } from "react-router-dom";
import PaymentDashboard from "./pages/Payment/PaymentDashboard";
import TicketDashboard from "./pages/Ticket Raised/TicketDashboard";
import Applications from "./pages/Applications";
// import NotificationList from "./pages/notifications/Notification"; // it is removed as per new design
import EmailWhatsappNotification from "./pages/notifications/EmailWhatsappNotification";
import Settings from "./pages/Settings";
import OtpSignin from "./superadmin/SignIn/OtpSignin";
import ResetPassword from "./superadmin/SignIn/ResetPassword";
import Webupdates from "./pages/webupdates/Webupdates";
import CareerGuidanceUpdate from "./pages/CareerGuidanceUpdate/CareerGuidanceUpdate";
import ContactInquiry from "./pages/ContactInquiry/ContactInquiry";
import JobManagement from "./pages/JobManagement/JobManagement";
import UserManagement from "./pages/UserManagement";
import Membership from './pages/Membership';
import ChangePassword from "./superadmin/ChangePassword";
import RolesPermissions from "./pages/RolesPermissions/Rolespermissions";
import SubAdminSignin from "./superadmin/SignIn/SubAdminSignin";

const adminRoutes = {
  path: "/admin",
  element: <AdminLayout />,
  children: [
    { path: "", element: <Navigate to="signin" replace /> },
    { path: "signin", element: <AdminSignIn /> },
    { path: "subadminsignin", element: <SubAdminSignin /> },
    { path: "otp-signin", element: <OtpSignin /> },
    { path: "reset-password", element: <ResetPassword /> },
    { path: "dashboard", element: <Dashboard /> },
    { path: "create-job", element: <CreateJobForm /> },
    { path: "web-update", element: <Webupdates /> },
    { path: "careerguidanceupdate", element: <CareerGuidanceUpdate /> },
    { path: "analytics", element: <Analytics /> },
    { path: "paymentDashboard", element: <PaymentDashboard /> },
    { path: "Applications", element: <Applications /> },
    { path: "ticket", element: <TicketDashboard /> },
    { path: "membership", element: <Membership />},
    { path: "emailwhatsappnotifications", element: <EmailWhatsappNotification /> },
    // { path: "notification", element: <NotificationList /> }, // it is removed as per new design
    { path: "settings", element: <Settings /> },
    { path: "contact", element: <ContactInquiry /> },
    { path: "jobmanagement", element: <JobManagement /> },
    { path: "users", element: <UserManagement /> },
    { path: "referenceCode", element: <ReferenceCode /> },
    { path: "*", element: <PageNotFound /> },
    { path: "roles", element: <RolesPermissions /> },
  ],
};

export const changePasswordRoutes = [
  { path: "/admin/change-password", element: <ChangePassword /> },
  { path: "/admin/change-password/:id", element: <ChangePassword /> },
];

export default adminRoutes;
