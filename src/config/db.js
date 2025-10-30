import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB);
    console.log("Ket noi db thanh cong");
  } catch (error) {
    console.log("Loi khi ket noi db ", error);
    process.exit(1);
  }
};
