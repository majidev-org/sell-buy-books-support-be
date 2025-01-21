import mongoose from "mongoose";
import { BookType } from "../types/index.js";
import Book, { IBook } from "./../models/Book.js";

async function getBooks(): Promise<IBook[]> {
	return await Book.find();
}
async function findBooks(criteria: string) {
	console.log("🚀 -> file: books.service.ts:9 -> findBooks -> criteria:", criteria);
	try {
		const books = await Book.find({
			$or: [
				{ title: criteria }, // Match by title
				{ iban: criteria }, // Match by IBAN
				{ medium: criteria },
				{ _id: mongoose.Types.ObjectId.isValid(criteria) ? criteria : undefined } // Match by ID if valid
			]
		});
		return books;
	} catch (error) {
		console.error("Error finding book:", error);
		throw error;
	}
}
async function createBook(book: BookType): Promise<IBook> {
	try {
		// Create and save the book
		const newBook = new Book(book);
		return await newBook.save();
	} catch (error) {
		console.error("Error saving book:", error);
		throw new Error("Could not create book");
	}
}

export { getBooks, createBook, findBooks };
