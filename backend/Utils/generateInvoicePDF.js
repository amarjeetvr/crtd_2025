import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { uploadToAzure } from "../config/azure.js";

/**
 * Generates a PDF invoice and uploads it to Azure Blob Storage.
 *
 * @param {Object} details - Payment and customer details.
 * @param {string} details.name - Customer's name.
 * @param {string} details.email - Customer's email.
 * @param {number} details.amount - Amount paid (in ₹).
 * @param {string} details.orderId - Razorpay order ID.
 * @param {string} details.paymentId - Razorpay payment ID.
 *
 * @returns {Promise<{ filePath: string, azureUrl: string }>} PDF file path and Azure URL
 */
export const generateInvoicePDF = async ({
  name,
  email,
  amount,
  orderId,
  paymentId,
}) => {
  // 1. Create PDF document
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  // 2. Ensure `/invoices` directory exists
  const invoicesDir = path.resolve("invoices");
  if (!fs.existsSync(invoicesDir)) {
    fs.mkdirSync(invoicesDir);
  }

  // 3. Define file path
  const fileName = `invoice-${paymentId}.pdf`;
  const filePath = path.join(invoicesDir, fileName);
  const writeStream = fs.createWriteStream(filePath);

  // 4. Pipe document to file
  doc.pipe(writeStream);

  // 5. Write content to invoice
  doc.fontSize(20).fillColor("#333").text("🧾 Payment Invoice", { align: "center" }).moveDown();
  doc.fontSize(10).fillColor("gray")
    .text("CRTD Technologies", { align: "center" })
    .text("www.crtd.com", { align: "center" })
    .text("support@crtd.com", { align: "center" })
    .moveDown();
  doc.fontSize(12).fillColor("#000")
    .text(`Customer Name: ${name}`)
    .text(`Email: ${email}`)
    .text(`Order ID: ${orderId}`)
    .text(`Payment ID: ${paymentId}`)
    .moveDown();
  doc.fontSize(14).fillColor("green").text(`Amount Paid: ₹${amount}`, { bold: true }).moveDown();
  doc.fontSize(10).fillColor("#999")
    .text("Status: Paid ✅")
    .text(`Date: ${new Date().toLocaleString()}`)
    .moveDown();
  doc.fontSize(8).fillColor("#ccc")
    .text("This invoice was generated automatically and is valid without seal or signature.", { align: "center" });

  // 6. End and write PDF
  doc.end();

  // 7. Wait for file to finish writing, then upload to Azure
  return new Promise((resolve, reject) => {
    writeStream.on("finish", async () => {
      try {
        const azureUrl = await uploadToAzure({ 
          originalname: fileName, 
          buffer: fs.readFileSync(filePath), 
          mimetype: "application/pdf" 
        });

        resolve({ filePath, azureUrl });
      } catch (error) {
        reject(error);
      }
    });

    writeStream.on("error", (err) => reject(err));
  });
};










// import PDFDocument from "pdfkit";
// import fs from "fs";
// import path from "path";
// import { cloudinary } from "../config/cloudinary.js";
// /**
//  * Generates a PDF invoice and saves it to the /invoices folder.
//  *
//  * @param {Object} details - Payment and customer details.
//  * @param {string} details.name - Customer's name.
//  * @param {string} details.email - Customer's email.
//  * @param {number} details.amount - Amount paid (in ₹).
//  * @param {string} details.orderId - Razorpay order ID.
//  * @param {string} details.paymentId - Razorpay payment ID.
//  *
//  * @returns {Promise<{ filePath: string, cloudinary: { url: string, public_id: string } }>} PDF file path
//  */
// export const generateInvoicePDF = async ({
//   name,
//   email,
//   amount,
//   orderId,
//   paymentId,
// }) => {
//   // 1. Create PDF document
//   const doc = new PDFDocument({ size: "A4", margin: 50 });

//   // 2. Ensure `/invoices` directory exists
//   const invoicesDir = path.resolve("invoices");
//   if (!fs.existsSync(invoicesDir)) {
//     fs.mkdirSync(invoicesDir);
//   }

//   // 3. Define file path
//   const fileName = `invoice-${paymentId}.pdf`;
//   const filePath = path.join(invoicesDir, fileName);
//   const writeStream = fs.createWriteStream(filePath);

//   // 4. Pipe document to file
//   doc.pipe(writeStream);

//   // 5. Write content to invoice
//   // 🔹 Header
//   doc
//     .fontSize(20)
//     .fillColor("#333")
//     .text("🧾 Payment Invoice", { align: "center" })
//     .moveDown();

//   // 🔹 Company Info
//   doc
//     .fontSize(10)
//     .fillColor("gray")
//     .text("CRTD Technologies", { align: "center" })
//     .text("www.crtd.com", { align: "center" })
//     .text("support@crtd.com", { align: "center" })
//     .moveDown();

//   // 🔹 Customer Info
//   doc
//     .fontSize(12)
//     .fillColor("#000")
//     .text(`Customer Name: ${name}`)
//     .text(`Email: ${email}`)
//     .text(`Order ID: ${orderId}`)
//     .text(`Payment ID: ${paymentId}`)
//     .moveDown();

//   // 🔹 Payment Summary
//   doc
//     .fontSize(14)
//     .fillColor("green")
//     .text(`Amount Paid: ₹${amount}`, { bold: true })
//     .moveDown();

//   // 🔹 Footer
//   doc
//     .fontSize(10)
//     .fillColor("#999")
//     .text("Status: Paid ✅")
//     .text(`Date: ${new Date().toLocaleString()}`)
//     .moveDown();

//   doc
//     .fontSize(8)
//     .fillColor("#ccc")
//     .text("This invoice was generated automatically and is valid without seal or signature.", {
//       align: "center",
//     });

//   // 6. End and write PDF
//   doc.end();

//   // 7. Return file path after saving and upload to Cloudinary
//   return new Promise((resolve, reject) => {
//     writeStream.on("finish", async () => {
//       try {
//         const result = await cloudinary.uploader.upload(filePath, {
//           folder: "CTRD/invoices",
//           resource_type: "raw",
//           public_id: `invoice-${paymentId}`,
//           format: "pdf",
//         });
//         resolve({
//           filePath,
//           cloudinary: {
//             url: result.secure_url,
//             public_id: result.public_id,
//           },
//         });
//       } catch (error) {
//         reject(error);
//       }
//     });
//     writeStream.on("error", (err) => reject(err));
//   });
// };