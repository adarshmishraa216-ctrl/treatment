import nodemailer from "nodemailer";

export default async function handler(req, res) {
  try {
    const body = req.body;

    // Office365 Transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.office365.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
      tls: { rejectUnauthorized: false },
    });

    // ---------- EMAIL TO ADMIN ----------
    await transporter.sendMail({
      from: `"Leeds Private Hospital Team" <${process.env.MAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      replyTo: body.email,
      subject: "New Consultation Request",
      html: `
        <h2>New Consultation Request</h2>
        <p><strong>Name:</strong> ${body.name}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Phone:</strong> ${body.phone}</p>
        <p><strong>Date:</strong> ${body.date}</p>
        <p><strong>Time:</strong> ${body.time}</p>
        <p><strong>Message:</strong> ${body.message}</p>
        <br/>
        <p><strong>Page Meta Information:</strong> ${body.metaTag}</p>
      `,
    });

    // ---------- CONFIRMATION EMAIL TO USER ----------
    await transporter.sendMail({
      from: `"Leeds Private Hospital" <${process.env.MAIL_USER}>`,
      to: body.email,
      subject: "Your Consultation Request Is Received",
      html: `
        <h2>Thank you, ${body.name}!</h2>
        <p>Your consultation request has been received.</p>
        <p>Our team will contact you shortly.</p>
        <br/>
        <p><strong>Leeds Private Hospital</strong></p>
      `,
    });

    return res.json({ success: true });

  } catch (error) {
    console.error("Mail error:", error);
    return res.json({ success: false, error: error.message });
  }
}
