
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Handling special characters in password if any, but relying on ENV
        // For this demo, using a local or cloud mongo URI.
        // If user didn't provide one, we default to local.
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/videostreamapp');

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
