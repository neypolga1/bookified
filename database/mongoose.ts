import mongoose from "mongoose";


const MONGODB_URI = process.env.MONGODB_URI;

if(!MONGODB_URI) throw new Error("MONGODB_URI is not defined in environment variables");

declare global {
    var mongooseCache: {
        conn : typeof mongoose | null,
        promise : Promise<typeof mongoose> | null
    }
}

const cache = global.mongooseCache || (global.mongooseCache = { conn : null, promise : null});

export const connectToDatabase = async () => {
    if (cache.conn) return cache.conn;

    if(!cache.promise){
        cache.promise = mongoose.connect(MONGODB_URI,{
            bufferCommands:false,
            serverSelectionTimeoutMS: 5000,
        });
    }

    try {
        cache.conn = await cache.promise;
    } catch (e) {
        cache.promise = null;
        console.error("MongoDB connection error. Please check your database connection.", e);

        throw new Error(
            "Database connection failed. If you are using a MongoDB Atlas SRV URI, verify your network/DNS can resolve it or switch to the standard connection string from Atlas.",
        );
    }
    console.info("MongoDB connected successfully");
    return cache.conn;
}

