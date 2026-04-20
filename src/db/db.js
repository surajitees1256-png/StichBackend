require('dotenv').config()
const mongoose = require('mongoose')

const connectdb=async ()=>{
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log("your database is connected✅");
        
    } catch (error) {
        console.error("Somethink went wrong❎", error)
    }
}

module.exports=connectdb
