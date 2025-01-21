import { Request, Response } from "express";
import * as bookService from "../services/books.service.js";
import { IBook } from "../models/Book.js";

async function getBooks(req: Request, res: Response): Promise<void> {
	try {
		const books = await bookService.getBooks();
		res.status(200).json(books);
	} catch (error) {
		console.error("Error fetching books:", error); // Log error for debugging
		res.status(500).json({
			message: "Error fetching books",
			error: error instanceof Error ? error.message : "Unknown error"
		});
	}
}
async function createBook(req: Request, res: Response): Promise<void> {
	try {
		// Destructure and validate input fields
		const { title, medium, price, iban } = req.body;

		if (!title || !medium || price == null || !iban) {
			res.status(400).json({
				message: "Validation error: title, medium, price, and iban are required."
			});
		}

		// Call service to create a new book
		const book = await bookService.createBook({ title, medium, price, iban });
		res.status(201).json(book);
	} catch (error) {
		console.error("Error creating book:", error); // Log error for debugging
		res.status(500).json({
			message: "Error creating book",
			error: error instanceof Error ? error.message : "Unknown error"
		});
	}
}
async function getBook(req: Request, res: Response): Promise<void> {
	try {
		// Destructure and validate input fields
		const query = req.params.query;
		if (!query) {
			res.status(400).json({
				message: "Validation error: iban is required."
			});
		}
		const book = await bookService.findBooks(query);
		console.log("🚀 -> file: books.controller.ts:49 -> getBook -> book:", book);
		if (!book) {
			res.status(400).json({ message: "BookNotFound" });
		}
		res.status(200).json(book);
	} catch (error) {
		console.error("Error fetching books:", error); // Log error for debugging
		res.status(500).json({
			message: "Error fetching books",
			error: error instanceof Error ? error.message : "Unknown error"
		});
	}
}
async function updateBook(req: Request, res: Response) {}
async function deleteBook(req: Request, res: Response) {}
export { getBooks, createBook, getBook, updateBook, deleteBook };
