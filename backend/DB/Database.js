import mongoose from "mongoose";

export const connectDB = async () => {
    const db = process.env.MONGO_URL;
    console.log("MONGO_URL:", db);

    if (!db) {
        const err = new Error(
            "Missing MONGO_URL in config.env"
        );
        console.error(err.message);
        throw err;
    }

    try {
        const { connection } = await mongoose.connect(db, {
            // mongoose 7 defaults are good; explicit parser option is no longer required
            serverSelectionTimeoutMS: 10000,
        });

        console.log(`MongoDB Connected to ${connection.host}`);
        return connection;
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        console.error("ERROR CODE:", error.code);
        console.error("ERROR MESSAGE:", error.message);
        if (error instanceof Error && error.message) {
            console.error(error.message);
        }
        if (error.stack) {
            console.error(error.stack);
        }
        throw error;
    }
};