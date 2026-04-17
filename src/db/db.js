const mongoose = require('mongoose') ;

async function connectDB(){

  try {

    await mongoose.connect(`${process.env.MONGODB_URI}${process.env.DB_NAME}`)
    console.log(`Database connected successfully to ${process.env.DB_NAME}`);
}

catch(err){
        console.error("Database connection error", err);
        
}

}

module.exports = connectDB