import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String, // link cdn cloudinary de hien thi anh nguoi dung
    },
  },
  {
    timestamps: false,
  }
);

const User = mongoose.model("User", userSchema);
export default User;
