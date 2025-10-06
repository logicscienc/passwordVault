import nodemailer from "nodemailer";

const mailSender = async (email, subject, htmlBody) => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // Send mail
    const info = await transporter.sendMail({
      from: `"Password Vault Support" <${process.env.MAIL_USER}>`, // professional sender
      to: email,
      subject: subject,
      html: htmlBody,
      replyTo: process.env.MAIL_USER,
    });

    console.log("Email sent:", info.response);
    return info;
  } catch (error) {
    console.error("Error sending email:", error.message);
    throw error;
  }
};

export default mailSender;
