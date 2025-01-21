import { Router } from "express";
import * as bookController from "../controllers/books.controller.js";
const router = Router();
router.get("/", bookController.getBooks);
router.get("/:query", bookController.getBook);
router.post("/", bookController.createBook);
router.put("/:id", bookController.updateBook);
router.delete("/:id", bookController.deleteBook);

export default router;
