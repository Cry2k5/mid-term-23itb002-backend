import express from "express";
import { protectRoute } from "../middlewares/authMiddleware.js";

import {
  addUser,
  updateUser,
  deleteUser,
  getUsers,
} from "../controllers/userController.js";

const router = express.Router();

router.use(protectRoute);

router.post("/addUser", addUser);

router.put("/updateUser/:id", updateUser);

router.delete("/deleteUser/:id", deleteUser);

router.get("/getUsers", getUsers);

export default router;
