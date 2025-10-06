// mail/templates/passwordResetTemplate.js
const passwordResetTemplate = (resetURL) => {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Password Reset Request</title>
  <style>
    body {
      background-color: #ffffff;
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.5;
      color: #333333;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      text-align: center;
    }
    .logo {
      max-width: 150px;
      margin-bottom: 20px;
    }
    .message {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 20px;
    }
    .body {
      font-size: 16px;
      margin-bottom: 20px;
    }
    .cta {
      display: inline-block;
      padding: 12px 25px;
      background-color: #FFD60A;
      color: #000000;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
      margin-top: 10px;
    }
    .support {
      font-size: 14px;
      color: #999999;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <a href="${process.env.FRONTEND_URL}">
      <img class="logo" src="https://i.ibb.co/7Xyj3PC/logo.png" alt="Password Vault Logo">
    </a>
    <div class="message">Password Reset Request</div>
    <div class="body">
      <p>Dear User,</p>
      <p>We received a request to reset your password. Click the button below to set a new password:</p>
      <a class="cta" href="${resetURL}">Reset Password</a>
      <p>If you did not request this, you can safely ignore this email. This link is valid for 1 hour only.</p>
    </div>
    <div class="support">
      Need help? Contact us at <a href="mailto:support@passwordvault.com">support@passwordvault.com</a>.
    </div>
  </div>
</body>
</html>`;
};

export default passwordResetTemplate;
