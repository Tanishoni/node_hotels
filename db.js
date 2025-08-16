// db.js
const mongoose = require('mongoose');
require('dotenv').config();
//This URL contain info so this will have to do hide 
//const mongoURL = 'mongodb+srv://tanishkasoni2504:Tanishka123@cluster1.komwerd.mongodb.net/mydb';
const mongoURL = process.env.DB_URL;
async function connectDB() {
  try {
    await mongoose.connect(mongoURL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1); // Exit if DB connection fails
  }
}

module.exports = connectDB;

