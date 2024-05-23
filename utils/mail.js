const nodemailer = require("nodemailer")


const taskTemplate = (title, description) => {
    const mailTemplate = `
    <html>
      <head>
        <style>
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <p>${description}</p>
      </body>
    </html>
  `;
  return mailTemplate
}

const taskUpdateTemplate = (title, description) => {
    const mailTemplate = `
    <html>
      <head>
        <style>
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <p>${description}</p>
      </body>
    </html>
  `;
  return mailTemplate
}


const registerTemplate = (username, password) => {
  const mailTemplate = `
  <html>
    <head>
      <style>
          /* Global styles */
          * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
          }

          body {
              font-family: Arial, sans-serif;
              font-size: 15px;
              line-height: 1.6;
              color: #333;
              background-color: #f5f5f5;
          }

          .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 40px;
              background: #FFFFFF;
              border-radius: 4px;
              box-shadow: 0px 4px 14px rgba(0, 0, 0, 0.03);
          }

          h1 {
              font-size: 24px;
              color: #28374C;
              margin-bottom: 20px;
              text-align: center;
          }

          p {
              margin-bottom: 20px;
              text-align: justify;
          }

          /* Media queries */
          @media screen and (max-width: 600px) {
              h1 {
                  font-size: 20px;
              }

              p {
                  font-size: 14px;
              }
          }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Welcome to the Rewards App</h1>
        <p>Dear ${username},</p>
        <p>Thank you for joining our Rewards App. Here are your login details:</p>
        <ul>
          <li><strong>Username:</strong> ${username}</li>
          <li><strong>Password:</strong> ${password}</li>
        </ul>
        <p style="margin-top:10px">We hope you enjoy our services!</p>
      </div>
    </body>
  </html>
`;
return mailTemplate;
}



const orderAcceptedTemplate = (user, orderDate, orderPrice, orderProduct) => {
    const mailTemplate = `
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            padding: 20px;
          }
          h1 {
            color: #333;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          table, th, td {
            border: 1px solid #ddd;
          }
          th, td {
            padding: 10px;
            text-align: left;
          }
          th {
            background-color: #f2f2f2;
          }
          ul {
            list-style-type: none;
            padding: 0;
          }
          ul li {
            margin-bottom: 10px;
          }
          a {
            color: #007bff;
            text-decoration: none;
          }
          a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <h1>Your Order Has Been Created</h1>
        <p>Hello ${user.fullname},</p>
        <p>Your order has been successfully created. Here are the details:</p>
        <table>
          <tr>
            <th colspan="2">Order Information:</th>
          </tr>
          <tr>
            <td><strong>Order Date:</strong></td>
            <td>${orderDate}</td>
          </tr>
          <tr>
            <td><strong>Order Price:</strong></td>
            <td>$${orderPrice}</td>
          </tr>
          <tr>
            <td><strong>Ordered Product:</strong></td>
            <td>${orderProduct.title}</td>
          </tr>
          <tr>
            <td><strong>Product Description:</strong></td>
            <td>${orderProduct.description}</td>
          </tr>
        </table>
        <h2>Delivery Information:</h2>
        <ul>
          <li><strong>Country:</strong> ${user.country}</li>
          <li><strong>City:</strong> ${user.city}</li>
          <li><strong>Address:</strong> ${user.address}</li>
        </ul>
        <p>You can view the product image <a href="${orderProduct.img}">here</a>.</p>
        <p>If you have any questions, feel free to contact us.</p>
        <p>Thank you,<br> EchoPerks</p>
      </body>
    </html>
  `;
  return mailTemplate;
}

const orderRejectedTemplate = (title) => {
    const mailTemplate = `
    <html>
      <head>
        <style>
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <p>If you have any questions, feel free to contact us.</p>
      </body>
    </html>
  `;
  return mailTemplate
}


const orderCreatedTemplate = (title, description) => {
    const mailTemplate = `
    <html>
      <head>
        <style>
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <p>${description}</p>
      </body>
    </html>
  `;
  return mailTemplate
}



const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: "aslantasezginn@gmail.com",
    pass: "atrijxwdpzjjdvii",
  },
});

const sendMail = async (to, subject, text) => {
  try {
    await transporter.sendMail({
      from: "aslantasezginn@gmail.com",
      to,
      subject,
      html:text,
    });
  } catch (error) {
    console.error("Mail gönderirken hata oluştu:");
  }
};

module.exports = { sendMail, taskTemplate, registerTemplate, taskUpdateTemplate, orderAcceptedTemplate, orderCreatedTemplate, orderRejectedTemplate };
