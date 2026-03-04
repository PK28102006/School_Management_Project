const mongoose = require("mongoose");

exports.connect = async () => {
  try {
    const dbPath = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/school_management";
    await mongoose.connect(dbPath);
    console.log(`HorizonSchool Db is connected to: ${dbPath}`);
  } catch (e) {
    console.log("Error in connecting to the db");
    console.error(e);
  }
};

//get

//post

//put

//delete

//