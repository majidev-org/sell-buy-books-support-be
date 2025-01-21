import { config } from "dotenv";
config();

import mongoose from "mongoose";
import { StrUndefined } from "../types";

// Load MongoDB URI
const uri: StrUndefined = process.env.MONGO_URI;

if (!uri) {
	throw new Error("MONGO_URI is not defined. Please check your .env file or environment variables.");
}

// Connect to MongoDB using Mongoose
const connectDB = async () => {
	try {
		console.log("Connecting to MongoDB...");
		await mongoose.connect(uri, {
			serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
			autoIndex: true // Build indexes automatically
		});
		console.log("Connected to MongoDB!");
	} catch (err: any) {
		console.error("Error connecting to MongoDB:", err.message);
		process.exit(1); // Exit the process with an error
	}
};

export default connectDB;
