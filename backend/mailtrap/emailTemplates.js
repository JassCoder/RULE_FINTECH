// --- VERIFICATION EMAIL ---
export const VERIFICATION_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Rule Account</title>
</head>
<body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f4f4f4;">
  <div style="background-color: #004d40; padding: 30px; text-align: center;">
    <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 4px; font-weight: bold;">RULE</h1>
  </div>
  <div style="background-color: #ffffff; padding: 40px; border-radius: 0 0 8px 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
    <h2 style="color: #004d40; margin-top: 0; font-size: 22px;">Security Verification</h2>
    <p>To continue setting up your <strong>Rule</strong> account, please verify your email address by entering the following secure code:</p>
    <div style="text-align: center; margin: 40px 0;">
      <div style="background-color: #f4fbf9; border: 1px solid #004d40; border-radius: 12px; padding: 25px; display: inline-block;">
        <span style="font-size: 38px; font-weight: bold; letter-spacing: 10px; color: #004d40; font-family: 'Courier New', Courier, monospace;">{verificationCode}</span>
      </div>
      <p style="font-size: 13px; color: #666; margin-top: 15px;">This code is valid for 15 minutes.</p>
    </div>
    <p style="font-size: 14px; color: #555;">If you did not request this code, your email may have been entered by mistake. No further action is required.</p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
    <p style="font-size: 14px; color: #333; margin-bottom: 0;">Regards,</p>
    <p style="font-size: 14px; color: #004d40; font-weight: bold; margin-top: 5px;">Rule Fintech Team</p>
  </div>
  <div style="text-align: center; margin-top: 25px; color: #999; font-size: 11px; padding-bottom: 30px;">
    <p>Automatic security notification. Do not reply to this message.</p>
  </div>
</body>
</html>
`;

// --- PASSWORD RESET REQUEST ---
export const PASSWORD_RESET_REQUEST_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
</head>
<body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f4f4f4;">
  <div style="background-color: #004d40; padding: 30px; text-align: center;">
    <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 4px; font-weight: bold;">RULE</h1>
  </div>
  <div style="background-color: #ffffff; padding: 40px; border-radius: 0 0 8px 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
    <h2 style="color: #004d40; margin-top: 0; font-size: 22px;">Password Reset</h2>
    <p>We received a request to reset your password for your Rule account. Click the button below to proceed:</p>
    <div style="text-align: center; margin: 40px 0;">
      <a href="{resetURL}" style="background-color: #004d40; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">Reset Password</a>
    </div>
    <p style="font-size: 13px; color: #666;">This link will expire in 1 hour for security reasons. If you did not make this request, please ignore this email.</p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
    <p style="font-size: 14px; color: #333; margin-bottom: 0;">Regards,</p>
    <p style="font-size: 14px; color: #004d40; font-weight: bold; margin-top: 5px;">Rule Security Team</p>
  </div>
  <div style="text-align: center; margin-top: 25px; color: #999; font-size: 11px; padding-bottom: 30px;">
    <p>Automatic security notification. Do not reply to this message.</p>
  </div>
</body>
</html>
`;

// --- PASSWORD RESET SUCCESS ---
export const PASSWORD_RESET_SUCCESS_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset Successful</title>
</head>
<body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f4f4f4;">
  <div style="background-color: #004d40; padding: 30px; text-align: center;">
    <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 4px; font-weight: bold;">RULE</h1>
  </div>
  <div style="background-color: #ffffff; padding: 40px; border-radius: 0 0 8px 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
    <div style="text-align: center; margin-bottom: 20px;">
      <div style="background-color: #e8f5e9; color: #2e7d32; width: 60px; height: 60px; line-height: 60px; border-radius: 50%; display: inline-block; font-size: 30px;">✓</div>
    </div>
    <h2 style="color: #004d40; text-align: center; margin-top: 0;">Security Updated</h2>
    <p>Hello, this is a confirmation that your password has been successfully changed. You can now log in using your new credentials.</p>
    <p style="font-size: 14px; color: #555;">If you did not perform this action, please contact our fraud department immediately.</p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
    <p style="font-size: 14px; color: #333; margin-bottom: 0;">Stay secure,</p>
    <p style="font-size: 14px; color: #004d40; font-weight: bold; margin-top: 5px;">Rule Compliance Team</p>
  </div>
</body>
</html>
`;

// --- WELCOME EMAIL ---
export const WELCOME_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Rule</title>
</head>
<body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f4f4f4;">
  <div style="background-color: #004d40; padding: 30px; text-align: center;">
    <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 4px; font-weight: bold;">RULE</h1>
  </div>
  
  <div style="background-color: #ffffff; border-radius: 0 0 8px 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); overflow: hidden;">
    <img src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400" alt="Welcome to Rule" style="width: 100%; height: auto; display: block; border-bottom: 1px solid #eee;">
    
    <div style="padding: 40px;">
      <h2 style="color: #004d40; margin-top: 0; font-size: 24px; font-weight: bold;">Welcome, {name}!</h2>
      
      <p style="font-size: 16px; color: #333;">Thanks for choosing <strong>Rule Fintech</strong>! We are happy to see you on board.</p>
      
      <p style="font-size: 16px; color: #333; margin-top: 20px;">To get started, take the next step in your financial journey:</p>
      
      <div style="text-align: center; margin: 35px 0;">
        <a href="{dashboardURL}" style="background-color: #004d40; color: #ffffff; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">Next Step</a>
      </div>
      
      <p style="font-size: 14px; color: #666;">If you need help getting started, check out our help center.</p>
      
      <p style="font-size: 14px; color: #999; margin-top: 30px; font-style: italic;">
        We hope you enjoy this journey as much as we enjoy creating it for you.
      </p>
      
      <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
      
      <p style="font-size: 14px; color: #333; margin-bottom: 0;">Regards,</p>
      <p style="font-size: 14px; color: #004d40; font-weight: bold; margin-top: 5px;">Rule Fintech Team</p>
    </div>
  </div>

  <div style="text-align: center; margin-top: 25px; padding-bottom: 30px;">
    <a href="#" style="color: #999; text-decoration: underline; font-size: 11px;">Unsubscribe</a>
    <p style="color: #999; font-size: 11px; margin-top: 10px;">Automatic security notification. Do not reply to this message.</p>
  </div>
</body>
</html>
`;
