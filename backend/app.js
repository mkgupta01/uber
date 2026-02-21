const dotenv = require('dotenv')
dotenv.config();
const cors = require('cors')
const cookieParser = require('cookie-parser')
const express = require('express');
const app = express();
const connectDB = require('./Db/db')

const userRoutes = require('./routes/user.routes')
const captainRoutes = require('./routes/captain.route')

connectDB()

app.use(cors());
app.use(express.json())
app.use(cookieParser())

app.use('/api/users', userRoutes)
app.use('/api/captain', captainRoutes)

module.exports = app