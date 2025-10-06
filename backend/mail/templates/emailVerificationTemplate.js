const otpTemplate = (otp) => {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>OTP Verification</title>
  <style>
    body {
      background-color: #ffffff;
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.4;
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
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 20px;
    }
    .otp {
      font-size: 24px;
      font-weight: bold;
      color: #FFD60A;
      margin: 20px 0;
    }
    .body {
      font-size: 16px;
      margin-bottom: 20px;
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
    <a href="https://password-vault-app.vercel.app">
      <img class="logo" src="https://i.ibb.co/7Xyj3PC/logo.png" alt="Password Vault Logo">
    </a>
    <div class="message">OTP Verification</div>
    <div class="body">
      <p>Dear User,</p>
      <p>Use the following One-Time Password (OTP) to verify your account:</p>
      <div class="otp">${otp}</div>
      <p>This OTP is valid for 5 minutes. If you did not request this, please ignore this email.</p>
    </div>
    <div class="support">
      Need help? Contact us at <a href="mailto:support@passwordvault.com">support@passwordvault.com</a>.
    </div>
  </div>
</body>
</html>`;
};

export default otpTemplate;
