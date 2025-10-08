import express from "express";
import { createUserController, deleteUserController, getUserController, getUsersController, updateUserController } from "../controllers/userController";
import { createUserValidator } from "../validators/userValidator";

const router = express.Router();

router.get("/", getUsersController);
router.get("/:id", getUserController);
router.post("/", createUserValidator, createUserController);
router.patch("/:id", updateUserController);
router.delete("/:id", deleteUserController);

export default router;
