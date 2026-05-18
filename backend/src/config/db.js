const mongoose = require("mongoose")

let connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connected successfully")
    } catch (error) {
        console.log("Error in Database connection")
    }
}

module.exports = connectDB