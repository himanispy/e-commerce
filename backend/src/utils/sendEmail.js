import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
    port: process.env.SMTP_PORT || 2525,
    auth: {
      user: process.env.SMTP_USER || '',
      password: process.env.SMTP_PASS || ''
    }
  });

  const mailOptions = {
    from: `${process.env.EMAIL_FROM || 'ShopSphere <noreply@shopsphere.com>'}`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;
