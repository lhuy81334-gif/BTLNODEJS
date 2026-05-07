const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/g2g_clone')
        console.log("MongoDB connected")
    } catch (err) {
        console.log("MongoDB error:", err)
        process.exit(1)
    }
}

module.exports = connectDB
