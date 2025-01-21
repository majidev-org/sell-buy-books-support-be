import express, { Express, json, NextFunction, Request, Response, urlencoded } from "express";
import router from "./routes/books-route.js";
import { config } from "dotenv";
import cors from "cors";
import { portType } from "./types/index.js";
import connectDB from "./configs/db.js";
config();
const app: Express = express();
const port: portType = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cors());
app.use("/books", router);

// Connect to database and start the server
connectDB()
	.then(() => {
		// Start the server
		app.listen(port, () => {
			console.log(`Server running on http://localhost:${port}`);
		});
	})
	.catch((err) => {
		console.error("Failed to connect to MongoDB:", err.message);
		process.exit(1); // Exit process if the connection fails
	});
// Error-handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
	console.error(err.stack);
	res.status(500).json({ message: "Internal Server Error" });
});
