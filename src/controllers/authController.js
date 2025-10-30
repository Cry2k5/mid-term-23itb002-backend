import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const signUp = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !password || !email) {
      return res
        .status(400)
        .json({ message: "Khong the thieu username, email, password" });
    }

    //kiem tra email hop le chua

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Email ko dung dinh dang" });
    }

    //Kiem tra user ton tai chua
    const duplicate = await User.findOne({ $or: [{ username }, { email }] });
    if (duplicate) {
      return res.status(400).json({ message: "user da ton tai" });
    }

    //ma hoa password
    const hashedPassword = await bcrypt.hash(password, 10); //salt: la so lan ma hoa cua bcypt:  2^10 lan

    // image random cho user:
    const idx = Math.floor(Math.random() * 100) + 1;
    const image = `https://avatar.iran.liara.run/public/${idx}.png`;

    // tao user moi
    await User.create({
      username: username,
      email: email,
      password: hashedPassword,
      image: image,
    });

    return res.status(201).json({ message: "Nguoi dung tao thanh cong" });
  } catch (error) {
    console.error("Loi khi goi signUp", error);
    return res.status(500).json({ message: "Loi he thong" });
  }
};

export const signIn = async (req, res) => {
  try {
    // lay input
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Thieu username hoac password" });
    }

    //kiem tra co phai la admin ko
    if (username !== "admin") {
      return res
        .status(403)
        .json({ message: "Chỉ admin mới có quyền đăng nhập" });
    }

    //lay password trong db so sanh voi password input
    const user = await User.findOne({ username });

    if (!user) {
      return res
        .status(401)
        .json({ message: "username hoac password ko chinh xac" });
    }
    //kiem tra password
    const passwordCorrect = await bcrypt.compare(password, user.password);

    if (!passwordCorrect) {
      return res
        .status(401)
        .json({ message: "username hoac password ko chinh xac" });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    console.log(token);
    return res.status(200).json({ message: "Dang nhap thanh cong", token });
  } catch (error) {
    console.error("Loi khi goi signIn", error);
    return res.status(500).json({ message: "Loi he thong" });
  }
};
export const logOut = async (req, res) => {
  res.clearCookie("jwt");
  return res.status(200).json({
    message: "Dang xuat thanh cong",
  });
};
