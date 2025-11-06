import express from 'express';
import bodyParser from 'body-parser';
import { createOrder, verifyPayment, webhookHandler ,getAllPayments, getPaymentMethodByRazorPayId,
createCareerGuidanceOrder, verifyCareerGuidancePayment, getAllCareerGuidancePayments} from '../../controllers/studentControllers/paymentController.js.js';
import { userValidateToken as JwtAuth } from "../../middlewares/JwtAuth.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

// Razorpay Order Creation
router.post('/create-order',JwtAuth, createOrder);

// Payment Verification
router.post('/verify-payment', JwtAuth, verifyPayment);

// Razorpay Webhook requires raw body (Not parsed by express.json)
router.post('/webhook', express.raw({ type: 'application/json' }), webhookHandler);

//data get in admin pannel
router.get('/all',verifyAdminOrSubAdminToken, getAllPayments);

router.get('/razorpay-payment/:id', getPaymentMethodByRazorPayId);

// careerGuidancePayment Routes
router.post('/create-career-guidance-order', JwtAuth, createCareerGuidanceOrder);
router.post('/verify-career-guidance-payment', JwtAuth, verifyCareerGuidancePayment);
router.get('/career-guidance-payments', getAllCareerGuidancePayments);

export default router;