const connectDB = require('./src/config/db')
let app = require('./src/app')

connectDB()
app.listen(3000,()=>{
    console.log("server listening port 3000")
})