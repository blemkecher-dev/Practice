import { Router } from "express";
import {
  createAuthor,
  getAuthors,
  getAuthor,
  replaceAuthor,
  updateAuthor,
  deleteAuthor,
} from "../controllers/AuthorController.js";

const router = Router();

router.post("/", createAuthor);
router.get("/", getAuthors);
router.get("/:id", getAuthor);
router.put("/:id", replaceAuthor);
router.patch("/:id", updateAuthor);
router.delete("/:id", deleteAuthor);

export default router;