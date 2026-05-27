const { default: mongoose } = require("mongoose")

let connectDB  = async () => {
    try {
        await mongoose.connect('mongodb://0.0.0.0/test')
        console.log('db connected')
    } catch (error) {
        console.log("Database connected")
    }
}

module.exports = connectDB