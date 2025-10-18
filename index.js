const express = require('express');
const morgan  = require('morgan');
const dotenv  = require('dotenv').config();

const app     = express();

const host    = process.env.APP_HOST;
const port    = process.env.APP_PORT;

app.use(morgan('combined')); // https://www.npmjs.com/package/morgan

app.get('/', (req, res) => { res.status(200).send('Привет!') })
app.use( (req, res) => { res.status(404).send('404 - страница не найдена.') } )

app.listen( port, host,  ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`);  })