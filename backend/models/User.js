import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      default: "user"
    },
    lastLogin:{
      type:Date,
      default:null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);