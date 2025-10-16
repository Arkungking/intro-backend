import express from "express";
import {
  createBlogController,
  deleteBlogController,
  getBlogController,
  getBlogsController,
  updateBlogController,
} from "../controllers/blogController";
import { createBlogValidator } from "../validators/blogValidator";

const router = express.Router();

router.get("/", getBlogsController);
router.get("/:id", getBlogController);
router.post("/", createBlogValidator, createBlogController);
router.patch("/:id", updateBlogController);
router.delete("/:id", deleteBlogController);

export default router;
