import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { User } from "./models/User.js"; // Adjust path if needed

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"));

const rehashPasswords = async () => {
  const users = await User.find();
  for (let user of users) {
    if (!user.password.startsWith("$2")) { // Only rehash plain-text
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
      await user.save();
      console.log(`Password rehashed for: ${user.email}`);
    }
  }
  console.log("✅ All passwords rehashed!");
  mongoose.disconnect();
};

rehashPasswords();
