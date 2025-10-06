import User from "../models/User.js";
import mailSender from "../utils/mailSender.js";
import passwordResetTemplate from "../mail/templates/passwordResetTemplate.js";
import bcrypt from "bcrypt";
import crypto from "crypto";

// Send Reset Password Link
export const resetPasswordToken = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: `This Email (${email}) is not registered.`,
      });
    }

    const token = crypto.randomBytes(20).toString("hex");

    await User.findOneAndUpdate(
      { email },
      { token, resetPasswordExpires: Date.now() + 3600000 }, // 1 hour
      { new: true }
    );

    const resetURL = `${process.env.FRONTEND_URL}/update-password/${token}`;

    await mailSender(email, "Password Reset Request", passwordResetTemplate(resetURL));

    return res.status(200).json({
      success: true,
      message: "Email sent successfully. Check your inbox to continue.",
    });
  } catch (error) {
    console.error("Reset Password Token Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error sending password reset email.",
      error: error.message,
    });
  }
};

// Reset Password
export const resetPassword = async (req, res) => {
  try {
    const { password, confirmPassword, token } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and Confirm Password do not match.",
      });
    }

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      });
    }

    if (user.resetPasswordExpires < Date.now()) {
      return res.status(403).json({
        success: false,
        message: "Token expired. Please request a new password reset.",
      });
    }

    const encryptedPassword = await bcrypt.hash(password, 10);

    await User.findOneAndUpdate(
      { token },
      { password: encryptedPassword, token: null, resetPasswordExpires: null },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Password reset successful. You can now log in.",
    });
  } catch (error) {
    console.error("Reset Password Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating password.",
      error: error.message,
    });
  }
};


