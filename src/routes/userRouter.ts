import express from "express";
import {
  createUserController,
  deleteUserController,
  getUserController,
  getUsersController,
  updateUserController,
} from "../controllers/userController";
import { createUserValidator } from "../validators/userValidator";
import { verifyRole, verifyToken } from "../middlewares/jwtMiddleware";

const router = express.Router();

router.get(
  "/",
  verifyToken(process.env.JWT_SECRET!),
  verifyRole(["ADMIN"]),
  getUsersController
);
router.get("/:id", getUserController);
router.post("/", createUserValidator, createUserController);
router.patch("/:id", updateUserController);
router.delete("/:id", deleteUserController);

export default router;
