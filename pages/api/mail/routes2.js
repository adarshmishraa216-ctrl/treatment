// FILE: /api/mail/drhair.js

import nodemailer from "nodemailer";

export default async function handler(req, res) {
  try {
    const body = req.body;

    // Office365 Transporter (same for both)
    const transporter = nodemailer.createTransport({
      host: "smtp.office365.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,   // marketing@leedsprivatehospital.co.uk
        pass: process.env.MAIL_PASS,   // password
      },
      tls: { rejectUnauthorized: false },
    });

    // ---------- SEND TO DR HAIR ADMIN ----------
    await transporter.sendMail({
      from: `"Dr Hair Clinic" <${process.env.MAIL_USER}>`,
      to: process.env.DRHAIR_ADMIN_EMAIL, // ONLY Dr Hair admin receives
      replyTo: body.email,
      subject: "New Hair Consultation Request - Dr Hair",
      html: `
        <h2>New Consultation Request (Dr Hair Clinic)</h2>
        <p><strong>Name:</strong> ${body.name}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Phone:</strong> ${body.phone}</p>
        <p><strong>Date:</strong> ${body.date}</p>
        <p><strong>Time:</strong> ${body.time}</p>
        <p><strong>Message:</strong> ${body.message}</p>

        <br/><hr/><br/>

        <p><strong>Page Source:</strong> ${body.metaTag}</p>
      `,
    });

    // ---------- SEND CONFIRMATION TO USER ----------
    await transporter.sendMail({
      from: `"Dr Hair Clinic" <${process.env.MAIL_USER}>`,
      to: body.email,
      subject: "Your Dr Hair Consultation Request Is Received",
      html: `
        <h2>Thank you, ${body.name}!</h2>
        <p>Your Dr Hair consultation request has been received.</p>
        <p>Our specialist team will contact you shortly.</p>

        <br/>
        <p><strong>Dr Hair Clinic</strong></p>
      `,
    });

    return res.json({ success: true });

  } catch (error) {
    console.error("Mail Error (DR HAIR):", error);
    return res.json({ success: false, error: error.message });
  }
}
