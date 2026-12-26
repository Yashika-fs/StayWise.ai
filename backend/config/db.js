const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;

        if (!uri) {
            console.warn('MONGO_URI is not configured. Starting server without database connection.');
            return;
        }

        await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${mongoose.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        console.warn('Continuing without a database connection so the API can still start.');
    }
};

module.exports = connectDB;
