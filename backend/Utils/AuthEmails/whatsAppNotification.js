// import twilio from "twilio";

const whatsAppNotification = async (student, message) => {
  try {
    if (!student.whatsAppNumber) {
      return {
        success: false,
        message: "Student does not have a valid Whatsapp number.",
      };
    }

    // Twilio client
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );

    // ✅ Send WhatsApp message
    await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:+91${student.whatsAppNumber}`,
      body: message,
    });

    return {
      success: true,
      message: "WhatsApp notification send Successfully !!",
    };
  } catch (error) {
    console.error("❌ Error on sending WhatsApp Notification:", error);
    return { success: false, message: "Failed to send WhatsApp Notification" };
  }
};

export default whatsAppNotification;
