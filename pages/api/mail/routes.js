import nodemailer from "nodemailer";

export default async function handler(req,res) {

  try {
    const body = await req.body;
    // console.log(body)

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // ---------- EMAIL TO ADMIN ----------
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: process.env.MAIL_USER, // your email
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
      `,
    });

    // ---------- CONFIRMATION EMAIL TO USER ----------
    await transporter.sendMail({
      from: process.env.MAIL_USER,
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
    return res.json({ success: false, error: error.message });
  }
}
