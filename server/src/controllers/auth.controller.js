import { User } from "../models/User.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// Generate unique user ID
const genUserId = async () => {
  const lastUser = await User.findOne().sort({ createdAt: -1 });
  const next = lastUser ? parseInt(lastUser.userId.replace("Ajicid", "")) + 1 : 1;
  return "Ajicid" + String(next).padStart(3, "0");
};

// Register Controller
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ error: "User already exists" });

    // Generate userId
    const userId = await genUserId();

    // Create user (password will be hashed by schema)
    const user = new User({ name, email, password, userId });
    await user.save();

    // Send welcome email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
    });

    const mailOptions = {
      from: `"Ajiwise" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "Welcome to Ajiwise 🎉",
      html: `
        <h2>Hello ${name},</h2>
        <p>Welcome to <b>Ajiwise</b>!</p>
        <h4>Your Account Details:</h4>
        <ul>
          <li><b>User ID:</b> ${userId}</li>
          <li><b>Email:</b> ${email}</li>
        </ul>
        <p>Enjoy your journey with Ajiwise 🚀</p>
        <p>Best regards,<br/>The Ajiwise Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    // Generate JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({ token, user });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Login Controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found. Please register." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
