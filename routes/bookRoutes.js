import { Router } from "express";
import {
  createBook,
  getBooks,
  getBook,
  replaceBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";

const router = Router();

router.post("/", createBook);
router.get("/", getBooks);
router.get("/:id", getBook);
router.put("/:id", replaceBook);
router.patch("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;