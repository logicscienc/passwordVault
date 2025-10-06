import bcrypt from "bcrypt";
import User from "../models/User.js";
import OTP from "../models/OTP.js";
import jwt from "jsonwebtoken";
import otpGenerator from "otp-generator";
import mailSender from "../utils/mailSender.js";
import  passwordUpdatedTemplate  from "../mail/templates/passwordUpdatedTemplate.js";
import dotenv from "dotenv";

dotenv.config();

// Signup Controller for Registering Users
export const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword, otp } = req.body;

    if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Password and Confirm Password do not match." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists. Please login." });
    }

    const latestOTP = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);
    if (latestOTP.length === 0 || otp !== latestOTP[0].otp) {
      return res.status(400).json({ success: false, message: "Invalid or expired OTP." });
    }

    const user = await User.create({ firstName, lastName, email, password });
    const { password: pwd, ...userData } = user._doc;

    return res.status(201).json({ success: true, user: userData, message: "User registered successfully." });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
};

// Login controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please fill in all required fields." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "User not registered. Please sign up." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Incorrect password." });
    }

    const token = jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });
    user.token = token;
    await user.save();

    const { password: pwd, ...userData } = user._doc;
    const options = { expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), httpOnly: true };

    res.cookie("token", token, options).status(200).json({
      success: true,
      token,
      user: userData,
      message: "User login successful.",
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Login failed. Please try again." });
  }
};

// Send OTP
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: "User is already registered." });

    const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });
    await OTP.create({ email, otp });

    return res.status(200).json({ success: true, message: "OTP sent successfully. Check your email." });
  } catch (error) {
    console.error("Send OTP error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Change Password
export const changePassword = async (req, res) => {
  try {
    const userDetails = await User.findById(req.user.id);
    const { oldPassword, newPassword, confirmNewPassword } = req.body;

    const isPasswordMatch = await bcrypt.compare(oldPassword, userDetails.password);
    if (!isPasswordMatch) return res.status(401).json({ success: false, message: "The old password is incorrect" });

    if (newPassword !== confirmNewPassword) return res.status(400).json({ success: false, message: "The new password and confirm password do not match" });

    const encryptedPassword = await bcrypt.hash(newPassword, 10);
    const updatedUserDetails = await User.findByIdAndUpdate(req.user.id, { password: encryptedPassword }, { new: true });

    try {
      const emailResponse = await mailSender(
        updatedUserDetails.email,
        "Password Updated Successfully",
        passwordUpdatedTemplate(updatedUserDetails.email, updatedUserDetails.firstName)
      );
      console.log("Email sent successfully:", emailResponse.response);
    } catch (error) {
      console.error("Error sending email:", error);
      return res.status(500).json({ success: false, message: "Error occurred while sending email", error: error.message });
    }

    return res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Error updating password:", error);
    return res.status(500).json({ success: false, message: "Error occurred while updating password", error: error.message });
  }
};


