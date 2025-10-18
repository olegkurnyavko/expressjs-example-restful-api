const express = require('express');
const app     = express(); 

const dotenv = require('dotenv').config();
const morgan = require('morgan');

const router = require('./api/router');

const host = process.env.APP_HOST;
const port = process.env.APP_PORT;

app.use(morgan('combined')); // https://www.npmjs.com/package/morgan

// Включаем парсинг JSON
app.use(express.json());

// Если нужно поддерживать x-www-form-urlencoded (например, при POST через форму)
app.use(express.urlencoded({ extended: true }));

router(app);

const db = require('./db/db');
db();

app.listen(port, host, ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`); })