import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/LandingPageRoutes/user.routes.js";
import EducationalRoutes from "./routes/studentRoutes/education.routes.js";
import CareerGuidenceRouter from "./routes/studentRoutes/careerGuidence.routes.js";
import personalDetailsRoutes from "./routes/studentRoutes/personalDetails.routes.js";
import paymentRoutes from "./routes/studentRoutes/paymentRoutes.js";
import membershipRoutes from "./routes/studentRoutes/memberRoutes.js";
import jobManagementRoutes from "./routes/superAdminRoutes/jobManagement.routes.js";
import JobApplicationRoutes from "./routes/studentRoutes/jobApplication.routes.js";
import webUpdateRoutes from "./routes/superAdminRoutes/webUpdate.routes.js";
import referenceRoutes from "./routes/superAdminRoutes/referenceCode.routes.js";
import adminUserRoutes from "./routes/superAdminRoutes/user.routes.js";
import analyticsRoutes from "./routes/superAdminRoutes/analytics.routes.js";
import emailWhatsappNotificationRoutes from "./routes/superAdminRoutes/emailWhatsappNotification.routes.js";
import membershipDetailsRoutes from "./routes/superAdminRoutes/membership.routes.js";
import studentMembershipDetailsRoutes from "./routes/studentRoutes/membership.routes.js";
import inquiryRoutes from "./routes/superAdminRoutes/adminInquiry.routes.js";
import jobApplicationRoutes from "./routes/superAdminRoutes/jobApplication.routes.js"; 
import rolesAndPermitionRoutes from "./routes/superAdminRoutes/rolesAndPermissions.routes.js";
import subAdminAuthRoutes from "./routes/subAdminRoutes/subAdminAuth.routes.js";
import stateTargetRoutes from "./routes/superAdminRoutes/stateTarget.routes.js";
import notificationsRoutes from "./routes/superAdminRoutes/notifications.routes.js";
import adminRoutes from "./routes/superAdminRoutes/admin.routes.js";
import AdminCareerGuidanceRoutes from "./routes/superAdminRoutes/careerGuidanceAdmin.routes.js";
import helmet from "helmet";
import morgan from "morgan";



const app = express();

// ===========================
// ✅ SECURITY + LOGGER
// ===========================
app.use(helmet());
app.use(morgan("dev"));

// ===========================
// ✅ CORS CONFIGURATION
// ===========================
function configureCORS() {
  // Remove trailing slash from origin to avoid CORS mismatch
  const origin = (process.env.CORS_ORIGIN || "*").replace(/\/$/, "");

  app.use(
    cors({
      origin,
      credentials: true,
    })
  );
}

// Call CORS configuration early
configureCORS();

// ===========================
// ✅ COOKIE PARSER
// ===========================
app.use(cookieParser());

// ===========================
// ✅ WEBHOOK RAW BODY
// ===========================
// import webhookRawBodyParser from "./middlewares/webhookRawBodyParser.js";
// app.use("/api/payment/webhook", webhookRawBodyParser);

// // ✅ Middleware for webhook signature validation
// import webhookBodyParser from "./middlewares/webhookBodyParser.js";
// app.use(webhookBodyParser);

// ===========================
// ✅ NORMAL BODY PARSERS
// ===========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===========================
// 🌐 ROUTES
// ===========================

app.use("/api/auth", authRoutes); //Protecting routes with authRoutes
// Landing Page Routes
app.use("/api/users", userRoutes);

// Student Routes
app.use("/api/personalDetails", personalDetailsRoutes);
app.use("/api/education", EducationalRoutes);
app.use("/api/jobApplication", JobApplicationRoutes);
app.use("/api/careerGuidence", CareerGuidenceRouter);
app.use("/api/studentMembership", studentMembershipDetailsRoutes);

// Also mount student job application routes directly under /api so
// router's internal paths like /job/apply become available at /api/job/apply
app.use("/api", JobApplicationRoutes);

// Payment Routes
app.use("/api/payment", paymentRoutes);
app.use("/api/user", membershipRoutes);

// SubAdmin Routes
app.use("/api/subAdminAuth",subAdminAuthRoutes);

// Super Admin Routes
app.use("/api/jobmanagement", jobManagementRoutes);
app.use("/api/webUpdate", webUpdateRoutes);
app.use("/api/references", referenceRoutes);
app.use("/api/users", adminUserRoutes);
app.use("/api/dashboard", adminUserRoutes);
app.use("/api/emailWhatsappNotification", emailWhatsappNotificationRoutes);
app.use("/api/jobs", jobApplicationRoutes);
app.use("/api/membership", membershipDetailsRoutes);
app.use("/api/rolesAndPermission",rolesAndPermitionRoutes)
app.use("/api/admin-guidance",AdminCareerGuidanceRoutes);

app.use("/api/analytics",analyticsRoutes);

app.use("/api/contactInquiry", inquiryRoutes);

// Notifications (summary/list/seen)
app.use('/api/notifications', notificationsRoutes);


//admin Auth
app.use("/api/admin", adminRoutes);



// Health Check
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));



app.use("/api/state-targets", stateTargetRoutes);
// ===========================
// ✅ EXPORT APP CONFIGURATION
// ===========================
export { app, configureCORS };

