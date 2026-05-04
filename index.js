const express = require('express');
const connectDB = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());

app.use('/authors', require('./routes/authorRoutes'));
app.use('/books', require('./routes/bookRoutes'));

connectDB();
app.listen(3000, () => console.log('Server started on port 3000'));