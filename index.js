const express = require('express');
const app     = express(); 
const morgan  = require('morgan');
const dotenv  = require('dotenv').config();


const router = require('./api/router');

const host = process.env.APP_HOST;
const port = process.env.APP_PORT;

app.use(  morgan('combined')  ); // https://www.npmjs.com/package/morgan

router(app);

app.listen( port, host, ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`); })