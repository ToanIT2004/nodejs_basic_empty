require('dotenv').config()
const compression = require("compression")
const helmet = require('helmet');
const morgan = require("morgan")
const cors = require('cors');
const cookieParser = require('cookie-parser');
const express = require("express")
const app = express()
const router = require("./routes");
const corsOptions = require('./config/corsOptions');
const { errorMiddleware } = require('./middlewares');

// init middleware
app.use(morgan("dev"))  // ['combined', 'common', 'short', 'tiny']
app.use(helmet());
app.use(compression()) // Giúp giảm 100 lần dữ liệu

app.use(cors(corsOptions));
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// init routes
app.use('/api', router);

// Middleware xử lý lỗi 
app.use(errorMiddleware);

module.exports = app