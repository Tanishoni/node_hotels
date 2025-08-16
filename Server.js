const express = require('express');

const bodyParser = require('body-parser');
const connectDB = require('./db'); // This is your async DB connection function
const Person = require('./Models/Person');

require('dotenv').config();
const PORT = process.env.PORT || 3000;
//Perameterized URL for find data with use of URL 
//PersonRoutes.js ko yaha export kaha to ese server import karna hoga 
const personRoutes = require('./Routes/PersonRoutes');

const app = express();
app.use(bodyParser.json());


app.get('/', (req, res) => {
  res.send("Welcome to my database it's my first step toward the finish it early ");
});

app.use('/person', personRoutes)

// Connect DB first, then start server
async function startServer() {
  await connectDB(); // wait until MongoDB connects
  app.listen(PORT, () => {
    console.log('Listening on port 3000');
  });
}

//Add comment for testing purposes it's connect online or not 
startServer();
