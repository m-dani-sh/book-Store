const express = require('express')
const app = express()
const cors = require('cors')
const path = require('path');
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true }));
const mongoose = require('mongoose')
require('dotenv').config(); // Load .env variables

app.use(express.json());
// Serve static files from the 'uploads' folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const route = require('./route/bookRoute.js')
const userRoute = require('./route/userRoute.js')

const Book = require('./model/bookModel.js')
app.use(cors({origin:'http://localhost:5173',credentials:true, methods:["Get","POST","PUT","DELETE"] }))
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
// mongoose.connect("mongodb+srv://Danish1:12345@cluster1.oefth.mongodb.net/").then(() => {
//     console.log('MongoDB connected');
// });

app.use('/book',route)
app.use('/user',userRoute)
app.listen(5000)

