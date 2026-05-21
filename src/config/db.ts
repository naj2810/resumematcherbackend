import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
    try {
        let mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            console.log('No MONGO_URI provided. Starting in-memory MongoDB Server (NO LOCAL DATABASE REQUIRED)...');
            const mongoServer = await MongoMemoryServer.create();
            mongoURI = mongoServer.getUri();
        }

        await mongoose.connect(mongoURI);
        console.log('MongoDB Connected successfully to:', mongoURI.includes('loopback') || mongoURI.includes('127.0.0.1') ? 'In-Memory Server' : mongoURI);
    } catch (err: any) {
        console.error(err.message);
        process.exit(1);
    }
};

export default connectDB;
