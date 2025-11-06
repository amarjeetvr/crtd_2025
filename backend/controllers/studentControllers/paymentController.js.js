import razorpay from '../../Utils/razorpayInstance.js';
import crypto from 'crypto';
import mongoose from 'mongoose';
import Order from '../../models/studentModels/Order.js';
import WebhookEvent from '../../models/studentModels/WebhookEvent.js';
import logger from '../../Utils/logger.js'; // Adjust path if needed
import { sendConfirmationEmail } from "../../Utils/mailer.js"; 
import Reference from '../../models/superAdminModels/referenceCode.model.js';
import { generateInvoicePDF } from "../../Utils/generateInvoicePDF.js"; // ✅ correct
import Student from '../../models/studentModels/personalDetails.model.js';
import User from '../../models/LandingPageModels/user.model.js';
import Education from '../../models/studentModels/Education.model.js';
import CareerGuidanceOrder from '../../models/studentModels/CareerGuidanceOrder.js';
import CareerGuidence from "../../models/studentModels/CareerGuidence.model.js";
// ✅ Create Razorpay Order


export const createOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    // console.log("user: ", req.userId);
    // console.log("Creating order for user:", req.userId);
    // ✅ Validate amount
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount provided' });
    }

    // ✅ Create order on Razorpay (amount in paisa)
    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100, // ♻ Convert ₹ to paisa
      currency: "INR",
      payment_capture: 1,
      notes: {
        userId: req.userId,                // ✅ attach userId
        email: req.user?.email || "",      // ✅ attach email
        name: req.user?.fullName || "",        // ✅ attach name
        purpose: "Payment from XYZ app", // 📝 optional metadata
      }
    });
    
    // console.log(razorpayOrder);

    // console.log("✅ Razorpay Order Created:", razorpayOrder.id);

    return res.status(201).json({
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    });

  } catch (error) {
    // 🔍 Log detailed error if Razorpay returns a response
    if (error.response) {
      console.error("❌ Razorpay API Error:", error.response.data);
    } else {
      console.error("❌ Razorpay Unknown Error:", error);
    }

    return res.status(500).json({ error: 'Failed to create Razorpay order' });
  }
};

// ✅ Verify Payment - Backend Step after Razorpay Checkout


export const verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    amount,
    email,
    name
  } = req.body;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // console.log("Verifying for user: ", req.userId);
    // 🔐 Step 1: Razorpay Signature Verification
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    console.log("🧪 Signature Match?", expectedSignature === razorpay_signature);

    if (expectedSignature !== razorpay_signature) {
      throw new Error("❌ Invalid signature. Payment verification failed.");
    }

    // fetch user's state from Student collection
    const userStudent = await User.findOne({email: email});
    const student = await Student.findOne({ userId: userStudent._id });
    const studentCollegeState = await Education.findOne({ userId: userStudent._id });

    const state = studentCollegeState ? studentCollegeState.collageState : (student ? student.permanentAddress.birthState : "Unknown");


    // Fetch payment method from Razorpay
    const paymentDetails = await razorpay.payments.fetch(razorpay_payment_id);
    const paymentMethod = paymentDetails.method; // e.g., 'card', 'upi', etc.

    // Extract detailed payment information based on payment method with defensive programming
    let enhancedPaymentDetails = {};
    
    try {
      if (paymentMethod === 'upi') {
        enhancedPaymentDetails = {
          upi_id: paymentDetails?.vpa || null,
          vpa: paymentDetails?.vpa || null,
          bank_name: paymentDetails?.bank || null,
          utr: paymentDetails?.acquirer_data?.rrn || null // UTR from acquirer data
        };
      } else if (paymentMethod === 'card') {
        // For card payments, fetch expanded card details if available
        let cardDetails = null;
        try {
          cardDetails = await razorpay.payments.fetchCardDetails(razorpay_payment_id);
        } catch (cardError) {
          console.warn('Failed to fetch card details:', cardError.message);
        }
        
        enhancedPaymentDetails = {
          card_last4: cardDetails?.last4 || paymentDetails?.card?.last4 || null,
          card_type: cardDetails?.type || paymentDetails?.card?.type || null,
          card_network: cardDetails?.network || paymentDetails?.card?.network || null,
          bank_name: paymentDetails?.bank || null,
          payment_id_short: razorpay_payment_id ? razorpay_payment_id.slice(-8) : null
        };
      } else if (paymentMethod === 'netbanking') {
        enhancedPaymentDetails = {
          bank_name: paymentDetails?.bank || null,
          account_last4: paymentDetails?.bank_account?.last4 || null,
          payment_id_short: razorpay_payment_id ? razorpay_payment_id.slice(-8) : null
        };
      } else if (paymentMethod === 'wallet') {
        enhancedPaymentDetails = {
          wallet_name: paymentDetails?.wallet || null,
          payment_id_short: razorpay_payment_id ? razorpay_payment_id.slice(-8) : null
        };
      }
    } catch (detailsError) {
      console.warn('Error extracting payment details:', detailsError.message);
      enhancedPaymentDetails = {
        payment_id_short: razorpay_payment_id ? razorpay_payment_id.slice(-8) : null,
        error: 'Failed to extract payment details'
      };
    }

    // 💾 Step 2: Save Order to MongoDB
    // const newOrder = new Order({
    //   amount,
    //   razorpay_order_id,
    //   razorpay_payment_id,
    //   razorpay_signature,
    //   customer_email: email || "customer@example.com",
    //   customer_name: name || "Guest",
    //   status: "Paid",
    //   paymentMethod, // Store payment method
    //   state, // Store the state
    //   paymentDetails: enhancedPaymentDetails, // Store detailed payment info
    //   createdAt: new Date()
    // });

    // await newOrder.save({ session });

    // Update existing Order created during createOrder
    const existingOrder = await Order.findOneAndUpdate(
      { razorpay_order_id },
      {
        $set: {
          razorpay_payment_id,
          razorpay_signature,
          status: "Paid", // but membership not yet activated
          paymentMethod,
          paymentDetails: enhancedPaymentDetails,
        }
      },
      { new: true, session }
    );

    if (!existingOrder) {
      throw new Error("Order not found for verification.");
    }



    await Reference.findOneAndUpdate(
      { email: email.toLowerCase() },
      { status: "Membership Done" },
      { new: true }
    );

    // 🧾 Step 3: Generate Invoice PDF
    // const { filePath } = await generateInvoicePDF({
    //   name,
    //   email,
    //   amount,
    //   orderId: razorpay_order_id,
    //   paymentId: razorpay_payment_id
    // });

    

    // ✉️ Step 4: Send Confirmation Email With PDF
    // try {
    //   await sendConfirmationEmail({
    //     email: email || "admin@gmail.com",
    //     name: name || "Customer",
    //     amount,
    //     orderId: razorpay_order_id,
    //     paymentId: razorpay_payment_id,
    //     // pdfPath: filePath
    //   });
    // } catch (emailError) {
    //   console.warn("⚠️ Email failed:", emailError.message);
    // }

        // console.log("Verifying for user email: ", req.userId);

        // const userToSaveMembership = await User.findById(req.userId);
        // if (userToSaveMembership) {
        //   await User.findByIdAndUpdate(
        //     req.userId,
        //     { membershipStatus: "Active" },
        //     { new: true }
        //   );
        // }

    // ✅ Step 5: Commit Transaction & Respond
    await session.commitTransaction();
    return res.status(200).json({
      success: true,
      message: "✅ Payment verified and order stored.",
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id
    });

  } catch (error) {
    await session.abortTransaction();
    console.error("❌ Verification Error:", error.message);
    return res.status(400).json({
      error: error.message || "Something went wrong during payment verification."
    });
  } finally {
    session.endSession();
  }
};


// ✅ Webhook Handler for Razorpay Events (e.g., payment.captured)
export const webhookHandler = async (req, res) => {
  // const secret = process.env.RAZORPAY_KEY_SECRET;
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = req.headers['x-razorpay-signature'];

  const generatedSignature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(req.body))
    .digest('hex');

  const isValid = signature === generatedSignature;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const logData = {
      event: req.body.event,
      order_id: req.body?.payload?.payment?.entity?.order_id || "N/A",
      payment_id: req.body?.payload?.payment?.entity?.id || "N/A",
      signature_valid: isValid,
    };

    logger.info(`📩 Razorpay webhook received: ${JSON.stringify(logData)}`);

    // ✅ Save event to the DB (auditing)
   const ip =
  req.headers["x-forwarded-for"] ||
  req.socket?.remoteAddress || // safer than outdated `connection`
  req.connection?.remoteAddress ||
  "unknown";

await WebhookEvent.create(
  [
    {
      event: req.body.event,
      payload: req.body.payload,
      raw: req.body,
      verified: isValid,
      ip,
      headers: req.headers,
      receivedAt: new Date(),
    },
  ],
  { session }
);

    if (!isValid) {
      logger.warn("⚠️  Invalid Razorpay signature detected.");
      await session.commitTransaction();
      return res.status(200).json({ status: "ignored", reason: "invalid_signature" });
    }

    const { event, payload } = req.body;

    

    if (event === 'payment.captured' && payload?.payment?.entity) {
  const payment = payload.payment.entity;
  console.log("payment details", payment);

  // Build payment details object (same strategy as your verifyPayment)
  let webhookPaymentDetails = {};
  try {
    if (payment.method === 'upi') {
      webhookPaymentDetails = {
        upi_id: payment.vpa || null,
        vpa: payment.vpa || null,
        bank_name: payment.bank || null,
        utr: payment.acquirer_data?.rrn || null,
      };
    } else if (payment.method === 'card') {
      webhookPaymentDetails = {
        card_last4: payment.card?.last4 || null,
        card_type: payment.card?.type || null,
        card_network: payment.card?.network || null,
        bank_name: payment.bank || null,
        payment_id_short: payment.id ? payment.id.slice(-8) : null,
      };
    } else if (payment.method === 'netbanking') {
      webhookPaymentDetails = {
        bank_name: payment.bank || null,
        account_last4: payment.bank_account?.last4 || null,
        payment_id_short: payment.id ? payment.id.slice(-8) : null,
      };
    } else if (payment.method === 'wallet') {
      webhookPaymentDetails = {
        wallet_name: payment.wallet || null,
        payment_id_short: payment.id ? payment.id.slice(-8) : null,
      };
    }
  } catch (err) {
    logger.warn('Error extracting webhook payment details:', err.message);
    webhookPaymentDetails = {
      payment_id_short: payment.id ? payment.id.slice(-8) : null,
      error: 'Failed to extract payment details'
    };
  }

  // Extract notes / identifying data (we added notes in createOrder)
  const notes = payment.notes || {};
  const noteUserId = notes.userId || null;
  const noteEmail = (notes.email || payment.email || null);
  const noteName = notes.name || null;
  const purpose = notes.purpose || "";

  if (purpose === "Career Guidance Payment") {
  // ===== CAREER GUIDANCE PAYMENT HANDLING =====
  
  // 1. Check if CareerGuidanceOrder already exists
  let existingCareerOrder = await CareerGuidanceOrder.findOne({ 
    razorpay_order_id: payment.order_id 
  }).session(session);

  if (!existingCareerOrder) {
    // Generate unique ticket ID
    const ticketId = await generateUniqueTicketId();
    
    // 2. Create CareerGuidanceOrder (payment record)
    const createdArr = await CareerGuidanceOrder.create([{
      userId: noteUserId,
      ticketId: ticketId,
      razorpay_order_id: payment.order_id,
      razorpay_payment_id: payment.id,
      amount: payment.amount / 100,
      status: "Paid",
      paymentMethod: payment.method,
      paymentDetails: webhookPaymentDetails,
      customer_email: noteEmail || null,
      customer_name: noteName || null,
      subject: notes.subject || "",
      description: notes.description || "",
      preferredTime: notes.preferredTime || "",
      state: "Unknown",
      createdAt: new Date()
    }], { session });
    
    existingCareerOrder = createdArr[0];
    logger.info(`🆕 CareerGuidanceOrder CREATED via webhook: ${payment.order_id}`);
    
    // 3. Create CareerGuidence (actual ticket)
    const guidanceTicket = new CareerGuidence({
      userId: noteUserId,
      ticketId: ticketId,
      subject: notes.subject || "",
      description: notes.description || "",
      preferredTime: notes.preferredTime || "",
      status: "Pending",
      orderId: existingCareerOrder._id,
      mentor: notes.mentor || "",
    });
    
    await guidanceTicket.save({ session });
    logger.info(`🎫 CareerGuidence ticket CREATED: ${ticketId}`);
    
    
    
  } else if (existingCareerOrder.status !== "Paid") {
    existingCareerOrder.razorpay_payment_id = payment.id;
    existingCareerOrder.status = "Paid";
    existingCareerOrder.paymentMethod = payment.method;
    existingCareerOrder.paymentDetails = webhookPaymentDetails;
    await existingCareerOrder.save({ session });
    logger.info(`🔄 CareerGuidanceOrder UPDATED: ${payment.order_id}`);
  } else {
    logger.info(`🔁 Duplicate webhook - career guidance already paid: ${payment.order_id}`);
  }

  // 5. Compute state and update
  let user = null;
  if (noteUserId) {
    try {
      user = await User.findById(noteUserId).session(session);
    } catch (e) {
      logger.warn('User lookup failed:', e.message);
    }
  }
  if (!user && noteEmail) {
    user = await User.findOne({ email: noteEmail.toLowerCase() }).session(session);
  }

  let state = existingCareerOrder.state || "Unknown";
  if (user) {
    const student = await Student.findOne({ userId: user._id }).session(session);
    const studentCollegeState = await Education.findOne({ userId: user._id }).session(session);
    state = studentCollegeState ? studentCollegeState.collageState
      : (student ? student.permanentAddress?.birthState : state);

    await CareerGuidanceOrder.findByIdAndUpdate(
      existingCareerOrder._id,
      {
        customer_email: noteEmail || existingCareerOrder.customer_email,
        customer_name: noteName || existingCareerOrder.customer_name,
        state
      },
      { session }
    );
  }

  // 6. Send confirmation email (optional)
  try {
    const emailToSend = noteEmail || existingCareerOrder.customer_email || "admin@example.com";
    const nameToSend = noteName || (user && user.fullName) || existingCareerOrder.customer_name || "Customer";
    
    await sendConfirmationEmail({
      email: emailToSend,
      name: nameToSend,
      amount: existingCareerOrder.amount,
      orderId: existingCareerOrder.razorpay_order_id,
      paymentId: existingCareerOrder.razorpay_payment_id,
      ticketId: existingCareerOrder.ticketId,
      subject: existingCareerOrder.subject
    });
  } catch (emailErr) {
    logger.warn("⚠️ Career guidance email failed:", emailErr.message);
  }
  }
  else {
  // Try to find an existing order (created from frontend verify or earlier)
  let existingOrder = await Order.findOne({ razorpay_order_id: payment.order_id }).session(session);

  if (!existingOrder) {
    // Create a new Order entry (include customer fields if available)
    const createdArr = await Order.create([{
      razorpay_order_id: payment.order_id,
      razorpay_payment_id: payment.id,
      amount: payment.amount / 100,
      status: "Paid",
      paymentMethod: payment.method,
      paymentDetails: webhookPaymentDetails,
      customer_email: noteEmail || null,
      customer_name: noteName || null,
      state: null, // will compute below
      createdAt: new Date()
    }], { session });

    existingOrder = createdArr[0];
    logger.info(`🆕 Order CREATED via webhook: ${payment.order_id}`);
  } else if (existingOrder.status !== "Paid") {
    // Update existing order (fill any missing fields)
    existingOrder.razorpay_payment_id = payment.id;
    existingOrder.status = "Paid";
    existingOrder.paymentMethod = payment.method;
    existingOrder.paymentDetails = webhookPaymentDetails;
    if (!existingOrder.customer_email && noteEmail) existingOrder.customer_email = noteEmail;
    if (!existingOrder.customer_name && noteName) existingOrder.customer_name = noteName;
    await existingOrder.save({ session });
    logger.info(`🔄 Order UPDATED via webhook: ${existingOrder.razorpay_order_id}`);
  } else {
    logger.info(`🔁 Duplicate webhook - Already paid: ${payment.order_id}`);
  }

  // --- Enrich order + activate membership ---
  // Find the user (prefer userId from notes, fallback to email)
  let user = null;
  if (noteUserId) {
    try {
      user = await User.findById(noteUserId).session(session);
    } catch (e) {
      logger.warn('User lookup by noteUserId failed:', e.message);
    }
  }
  if (!user && noteEmail) {
    user = await User.findOne({ email: noteEmail.toLowerCase() }).session(session);
  }

  // Compute state (mirror verifyPayment logic)
  let state = existingOrder.state || "Unknown";
  if (user) {
    const student = await Student.findOne({ userId: user._id }).session(session);
    const studentCollegeState = await Education.findOne({ userId: user._id }).session(session);
    state = studentCollegeState ? studentCollegeState.collageState
          : (student ? student.permanentAddress?.birthState : state);

    // update order with user details + state
    await Order.findByIdAndUpdate(
      existingOrder._id,
      {
        customer_email: noteEmail || existingOrder.customer_email,
        customer_name: noteName || existingOrder.customer_name,
        state
      },
      { session }
    );
  } else if (noteEmail) {
    // If there's no user record, still set email/name on order
    await Order.findByIdAndUpdate(
      existingOrder._id,
      {
        customer_email: noteEmail,
        customer_name: noteName || existingOrder.customer_name
      },
      { session }
    );
  }

  // Update Reference collection if email exists (mirror verifyPayment)
  if (noteEmail) {
    try {
      await Reference.findOneAndUpdate(
        { email: noteEmail.toLowerCase() },
        { status: "Membership Done" },
        { new: true, session }
      );
    } catch (e) {
      logger.warn('Reference update failed:', e.message);
    }
  }

  // Activate membership on the user (source of truth)
  if (user) {
    try {
      await User.findByIdAndUpdate(user._id, { membershipStatus: "Active" }, { session });
      logger.info(`🎉 Membership activated for user: ${user._id}`);
    } catch (e) {
      logger.warn('Activating membership failed:', e.message);
    }
  } else if (noteEmail) {
    try {
      await User.findOneAndUpdate({ email: noteEmail.toLowerCase() }, { membershipStatus: "Active" }, { session });
      logger.info(`🎉 Membership activated for email: ${noteEmail}`);
    } catch (e) {
      logger.warn('Activating membership by email failed:', e.message);
    }
  }

  // Send confirmation email (best-effort; do not fail transaction if mail fails)
  try {
    const emailToSend = noteEmail || existingOrder.customer_email || "admin@example.com";
    const nameToSend = noteName || (user && user.fullName) || existingOrder.customer_name || "Customer";
    await sendConfirmationEmail({
      email: emailToSend,
      name: nameToSend,
      amount: (existingOrder.amount || payment.amount / 100),
      orderId: existingOrder.razorpay_order_id,
      paymentId: existingOrder.razorpay_payment_id,
    });
  } catch (emailErr) {
    logger.warn("⚠️ Webhook: confirmation email failed:", emailErr.message);
  }
}
    }

    await session.commitTransaction();
    return res.status(200).json({ status: "ok" });

  } catch (error) {
    await session.abortTransaction();
    logger.error(`❌ Webhook Handler Error: ${error.message}`);
    return res.status(500).json({ error: error.message });

  } finally {
    session.endSession();
  }
};

// payment data in admin pannel
export const getAllPayments = async (req, res) => {
  try {
        const subAdmin = req.subAdmin || null;

    const payments = await Order.find().sort({ createdAt: -1 });
    
    // Enhanced payments with detailed information
    const enhancedPayments = await Promise.all(
      payments.map(async (payment) => {
        let paymentDetailsForDisplay = payment.paymentDetails || {};
        
        // If payment details are missing and we have a payment ID, fetch from Razorpay
        if (!payment.paymentDetails && payment.razorpay_payment_id) {
          try {
            const razorpayPayment = await razorpay.payments.fetch(payment.razorpay_payment_id);
            
            // Extract payment details based on method with defensive programming
            if (razorpayPayment?.method === 'upi') {
              paymentDetailsForDisplay = {
                upi_id: razorpayPayment?.vpa || null,
                vpa: razorpayPayment?.vpa || null,
                bank_name: razorpayPayment?.bank || null,
                utr: razorpayPayment?.acquirer_data?.rrn || null // UTR from acquirer data
              };
            } else if (razorpayPayment?.method === 'card') {
              // Try to get enhanced card details
              let cardDetails = null;
              try {
                cardDetails = await razorpay.payments.fetchCardDetails(payment.razorpay_payment_id);
              } catch (cardError) {
                console.warn(`Failed to fetch card details for ${payment.razorpay_payment_id}:`, cardError.message);
              }
              
              paymentDetailsForDisplay = {
                card_last4: cardDetails?.last4 || razorpayPayment?.card?.last4 || null,
                card_type: cardDetails?.type || razorpayPayment?.card?.type || null,
                card_network: cardDetails?.network || razorpayPayment?.card?.network || null,
                bank_name: razorpayPayment?.bank || null,
                payment_id_short: payment.razorpay_payment_id ? payment.razorpay_payment_id.slice(-8) : null
              };
            } else if (razorpayPayment?.method === 'netbanking') {
              paymentDetailsForDisplay = {
                bank_name: razorpayPayment?.bank || null,
                account_last4: razorpayPayment?.bank_account?.last4 || null,
                payment_id_short: payment.razorpay_payment_id ? payment.razorpay_payment_id.slice(-8) : null
              };
            } else if (razorpayPayment?.method === 'wallet') {
              paymentDetailsForDisplay = {
                wallet_name: razorpayPayment?.wallet || null,
                payment_id_short: payment.razorpay_payment_id ? payment.razorpay_payment_id.slice(-8) : null
              };
            }
            
            // Update the database with the fetched details
            await Order.findByIdAndUpdate(payment._id, {
              paymentDetails: paymentDetailsForDisplay,
              paymentMethod: razorpayPayment?.method || payment.paymentMethod // Update if missing
            });
            
          } catch (razorpayError) {
            console.warn(`Failed to fetch payment details for ${payment.razorpay_payment_id}:`, razorpayError.message);
            paymentDetailsForDisplay = {
              payment_id_short: payment.razorpay_payment_id ? payment.razorpay_payment_id.slice(-8) : null,
              error: 'Failed to fetch payment details'
            };
          }
        }

        // Fetch user education data for passing year and other details
        let userEducationData = {
          passingYear: null,
          collegeState: null,
          birthState: null
        };

        try {
          // First try to get user by customer_email
          let user = null;
          if (payment.customer_email) {
            user = await User.findOne({ email: payment.customer_email.toLowerCase() });
          }

          if (user) {
            // Get education details for passing year and college state
            const education = await Education.findOne({ userId: user._id });
            if (education) {
              userEducationData.passingYear = education.yearOfPassing || null;
              userEducationData.collegeState = education.collageState || null;
            }

            // Get student details for birth state (fallback if not in education)
            const student = await Student.findOne({ userId: user._id });
            if (student) {
              userEducationData.birthState = student.permanentAddress?.birthState || null;
            }
          }
        } catch (userDataError) {
          console.warn(`Failed to fetch user education data for payment ${payment._id}:`, userDataError.message);
        }
        
        return {
          ...payment.toObject(),
          paymentDetails: paymentDetailsForDisplay,
          ...userEducationData // Add passing year, college state, birth state
        };
      })
    );

    let filteredPayments = enhancedPayments;
    if (subAdmin) {
      const { passingYear, birthPlaceState, collegeStates } = subAdmin;

      filteredPayments = enhancedPayments.filter((p) => {
        // Filter by passing year (now available from user education data)
        const matchPassing = !passingYear?.length || passingYear.includes(String(p.passingYear));
        
        // Filter by birth place state (from payment.state field or birthState from user data)
        const matchBirth = !birthPlaceState?.length || 
        birthPlaceState.includes(p.birthState) ||
        birthPlaceState.includes(p.state);
        
        // Filter by college state (from user education data)
        const matchCollege = !collegeStates?.length || 
        collegeStates.includes(p.state) ||
          collegeStates.includes(p.collegeState);

        return matchPassing && matchBirth && matchCollege;
      });
    }
  
    res.json(filteredPayments);
  } catch (error) {
    console.error("Error in getAllPayments:", error);
    res.status(500).json({ error: "Failed to fetch payments" });
  }
};

export const getPaymentMethodByRazorPayId = async (req,res)=>{
  try {
      const razorpayPayment = await razorpay.payments.fetch(req.params.id);
      res.json(razorpayPayment.method);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch payment method" });
  }
}

const generateUniqueTicketId = async () => {
  let ticketId;
  let isUnique = false;
  while (!isUnique) {
    ticketId = Math.floor(10000 + Math.random() * 90000).toString();
    const existing = await CareerGuidanceOrder.findOne({ ticketId });
    if (!existing) {
      isUnique = true;
    }
  }
  return ticketId;
};

export const createCareerGuidanceOrder = async (req, res) => {
  try {
    const { amount, guidanceDetails } = req.body;
    
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount provided' });
    }

    // Create Razorpay order only (no DB save)
    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      payment_capture: 1,
      notes: {
        userId: req.userId,
        email: req.user?.email || "",
        name: req.user?.fullName || "",
        purpose: "Career Guidance Payment", // Key identifier
        subject: guidanceDetails.subject,
        preferredTime: guidanceDetails.time,
        description: guidanceDetails.description,
        mentor: guidanceDetails.mentor || ""
      }
    });

    return res.status(201).json({
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    });
  } catch (error) {
    console.error("❌ Career Guidance Order Creation Error:", error);
    return res.status(500).json({ error: 'Failed to create career guidance order' });
  }
};

// Verify Career Guidance Payment (with session for consistency)
export const verifyCareerGuidancePayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Signature verification (same as membership)
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    console.log("🧪 Career Guidance Signature Match?", expectedSignature === razorpay_signature);

    if (expectedSignature !== razorpay_signature) {
      throw new Error("❌ Invalid signature. Payment verification failed.");
    }

    await session.commitTransaction();

    return res.status(200).json({
      success: true,
      message: "✅ Payment verified. Career guidance session will be processed.",
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id
    });

  } catch (error) {
    await session.abortTransaction();
    console.error("❌ Career Guidance Verification Error:", error.message);
    return res.status(400).json({
      error: error.message || "Something went wrong during payment verification."
    });
  } finally {
    session.endSession();
  }
};

// Get all career guidance payments (for admin dashboard)
export const getAllCareerGuidancePayments = async (req, res) => {
  try {
    const payments = await CareerGuidanceOrder.find().sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    console.error("Error in getAllCareerGuidancePayments:", error);
    res.status(500).json({ error: "Failed to fetch career guidance payments" });
  }
};
