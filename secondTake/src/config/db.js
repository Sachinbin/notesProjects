const { default: mongoose } = require("mongoose");

let connectDB = async () =>{
    try {
        await mongoose.connect("mongodb://0.0.0.0/notes")
        console.log('DB Connection failed');
        
    } catch (error) {
        console.log('Db connected');
        
    }
}

module.exports = connectDB;