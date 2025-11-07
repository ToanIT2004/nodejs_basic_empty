const nodemailer = require("nodemailer");

const sendMail = async (email, subject, html) => {
  const transporter = await nodemailer.createTransport({
    // host: process.env.MAIL_HOST,
    // service: process.env.MAIL_PORT,
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // true cho port 465, false cho 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: "Truy Xuất Nguồn Gốc Nông Sản Trái Cây",
    to: email,
    subject,
    html
  };

  // Sửa thành: truyền trực tiếp object mailOptions
  const result = await transporter.sendMail(mailOptions);  // Bỏ wrapper { message }
  return result;
};

module.exports = sendMail; 