import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ProtectedRoute from "./components/protectedRoute";
import adminRoutes from "./admin/routes";
import MainLayout from "./components/student/MainLayout";

// Admin Pages
import AdminSignIn from "./admin/superadmin/SignIn/SignIn";
import OtpSignin from "./admin/superadmin/SignIn/OtpSignin";
import Reset from "./admin/superadmin/SignIn/ResetPassword";
import SubAdminSignin from "./admin/superadmin/SignIn/SubAdminSignin.jsx";
import ChangePassword from "./admin/superadmin/ChangePassword.jsx";
// Landing Pages
import Home from "./components/crtd_website_page/home/home";
import FresherJobs from "./components/crtd_website_page/fresherJobs/fresherJobs";
import AllContactUs from "./components/crtd_website_page/contactUs/allContactUs";
import PricingTab from "./components/crtd_website_page/pricing/components/pricingTab";
import ServicesTab from "./components/crtd_website_page/services/components/servicesTab";
import LoginPage from "./components/crtd_website_page/loginAndSignUp/components/loginPage/loginPage";
import SignUpPage from "./components/crtd_website_page/loginAndSignUp/components/signUp/signUpPage";
import ForgotPassword from "./components/crtd_website_page/loginAndSignUp/components/forgotPassword/ForgotPassword";
import ResetPassword from "./components/crtd_website_page/loginAndSignUp/components/resetPassword/ResetPassword";
import VerifyOtp from "./components/crtd_website_page/loginAndSignUp/components/verifyOtp/VerfyOtp";          
import StayUpdatedPage from "./components/crtd_website_page/FooterComponents/StayUpdatedModal"

// Student Pages
import DashboardLayout from "./components/student/meet/dashboardLayout";
import Meeting from "./components/student/meet/meeting";
import PersonalDetails from "./components/student/personalDetails/personalDetails";
import ConfirmPersonalDetails from "./components/student/personalDetails/confirmPersonalDetails";
import EditDetails from "./components/student/personalDetails/editDetails";
import CareerGuidance from "./components/student/career-Guidance/careerGuidance";
import RequestNewGuidance from "./components/student/career-Guidance/requestNewGuidance";
import AccountSettings from "./components/student/accountSetting/accountSetting";
import EducationalInfo from "./components/student/education/educationInfo";
import EditEducationInfo from "./components/student/education/editEducationInfo";
import Job from "./components/student/jobBoard/job";
import Popup from "./components/student/jobBoard/popup";
import StudentHome from "./components/student/student-dashboard/components/home/home";
import PaymentDone from "./components/student/afterpay/paymentDone";
import NewUserSignup from "./components/crtd_website_page/loginAndSignUp/components/newUser/NewUserSignup";

import PrivacyNotice from "./components/crtd_website_page/PrivacyNotice";

import JobManagement from "./admin/pages/JobManagement/JobManagement.jsx";

import NotFound from "./components/notFound";
import ScrollToTop from "./components/scrollToTop";
import AdminCreateAccount from "./admin/components/CreateAdminAccount/AdminCreateAccount.jsx";
import OtpSubAdmin from "./admin/superadmin/SignIn/OtpSubAdmin.jsx";
import SubAdminResetPassword from "./admin/superadmin/SignIn/SubAdminResetPassword.jsx"
import SubadminResetPasswordLink from "./admin/superadmin/SignIn/SubadminResetPasswordLink.jsx";


function App() {
  return (
    <>
      <ToastContainer position="bottom-right" />
      <ScrollToTop />
      <Routes>
        {/* ✅ Admin SignIn Route */}
        <Route path="/admin/signin" element={<AdminSignIn />} />
         <Route path="/admin/subadminsignin" element={<SubAdminSignin />} />
        <Route path="/admin/otp-signin" element={<OtpSignin />} />
        <Route path="/admin/forgot-password" element={<Reset />} />
        <Route path="/admin/change-password" element={<ChangePassword />} />
          <Route path="admin/create-account" element= {<AdminCreateAccount /> }/>
            <Route path="admin/otp-subAdmin" element= {<OtpSubAdmin /> }/>
            <Route path="admin/subadmin-forgot-password" element= {<SubAdminResetPassword /> }/>
            <Route path="admin/subadmin-reset-link/:token" element= {<SubadminResetPasswordLink /> }/>

        {/* ✅ Admin Dashboard Routes */}
        <Route path={adminRoutes.path} element={adminRoutes.element}>
          {adminRoutes.children.map((route, idx) => (
            <Route key={idx} path={route.path} element={route.element} />
          ))}
        </Route>

        {/* 🌐 Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/fresherJobs" element={<FresherJobs />} />
        <Route path="/contact-us" element={<AllContactUs />} />
        <Route path="/pricing" element={<PricingTab />} />
        <Route path="/services" element={<ServicesTab />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/newUserRegistration" element={<NewUserSignup/>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/PrivacyNotice" element={<PrivacyNotice />} />
        <Route path="/stay-updated" element={<StayUpdatedPage />} />

        {/* 👤 Student Routes (Protected) */}
        <Route
          path="/personal-details"
          element={
            <ProtectedRoute>
              {(userData) => <PersonalDetails userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/editprofile"
          element={
            <ProtectedRoute>
              {(userData) => <EditDetails userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/confirmprofile"
          element={
            <ProtectedRoute>
              {(userData) => <ConfirmPersonalDetails userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/careerguidance"
          element={
            <ProtectedRoute>
              {(userData) => <CareerGuidance userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/requestnewguidance"
          element={
            <ProtectedRoute>
              {(userData) => <RequestNewGuidance userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/educational-info"
          element={
            <ProtectedRoute>
              {(userData) => <EducationalInfo userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-educational-info"
          element={
            <ProtectedRoute>
              {(userData) => <EditEducationInfo userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/accountsetting"
          element={
            <ProtectedRoute>
              {(userData) => <AccountSettings userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/job-board"
          element={
            <ProtectedRoute>
              {(userData) => <Job userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/popup"
          element={
            <ProtectedRoute>
              {(userData) => <Popup userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {(userData) => <StudentHome userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/pay-now"
          element={
            <ProtectedRoute>
              {(userData) => (
                <DashboardLayout userData={userData}>
                  <Meeting userData={userData} />
                </DashboardLayout>
              )}
            </ProtectedRoute>
          }
        />
        <Route
          path="/job-management"
          element={
            <ProtectedRoute>
              {(userData) => <JobManagement userData={userData} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment-done"
          element={
            <ProtectedRoute>
              {(userData) => <PaymentDone userData={userData} />}
            </ProtectedRoute>
          }
        />
        {/* ❌ Catch-all Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
