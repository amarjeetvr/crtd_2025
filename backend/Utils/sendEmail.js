import nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
host: process.env.SMTP_HOST,
port: Number(process.env.SMTP_PORT || 587),
secure: false,
auth: {
user: process.env.SMTP_USER,
pass: process.env.SMTP_PASS
}
});


export async function sendOtpEmail({ otp }) {
const to = process.env.OTP_TO_EMAIL; // fixed recipient
const info = await transporter.sendMail({
from: process.env.SMTP_USER,
to,
subject: 'CRTD Admin Account Creation OTP',
text: `Your OTP is: ${otp}. It expires in 10 minutes.`,
html: `<p>Your OTP is: <b>${otp}</b>. It expires in <b>10 minutes</b>.</p>`
});
return info.messageId;
}