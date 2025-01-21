import { Schema, model, Document } from "mongoose";


// Define the TypeScript interface for a Book document
export interface IBook extends Document {
	title: string;
	medium: string;
	price: number;
	iban?: string; // Optional field
}

// Create the schema
const bookSchema = new Schema<IBook>({
	title: { type: String, required: true },
	medium: { type: String, required: true },
	price: { type: Number, required: true },
	iban: { type: String } // Optional by default
});

// Create and export the model
export default model<IBook>("Book", bookSchema);
