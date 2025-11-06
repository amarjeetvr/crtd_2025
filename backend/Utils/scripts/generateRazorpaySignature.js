import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateInvoicePDF = async ({ name, email, amount, orderId, paymentId }) => {
  const doc = new PDFDocument();

  const invoicesDir = path.resolve("invoices");
  if (!fs.existsSync(invoicesDir)) fs.mkdirSync(invoicesDir);

  const fileName = `invoice-${paymentId}.pdf`;
  const filePath = path.join(invoicesDir, fileName);
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  doc.fontSize(18).text("🧾 CRTD Technologies - Payment Invoice", { align: "center" });
  doc.moveDown();

  doc.fontSize(12)
    .text(`Customer Name: ${name}`)
    .text(`Email: ${email}`)
    .text(`Order ID: ${orderId}`)
    .text(`Payment ID: ${paymentId}`)
    .text(`Amount Paid: ₹${amount}`)
    .text(`Status: Paid`)
    .text(`Date: ${new Date().toLocaleString()}`);

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on("finish", () => resolve({ filePath }));
    stream.on("error", (err) => reject(err));
  });
};