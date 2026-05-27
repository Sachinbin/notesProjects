const { default: mongoose } = require("mongoose")

let connectDB = async () => {
    try {
         await mongoose.connect("mongodb://0.0.0.0/notes")
        console.log('DB Connected');
    } catch (error) {
       console.log("db connection failed") 
    }
}

module.exports = connectDB