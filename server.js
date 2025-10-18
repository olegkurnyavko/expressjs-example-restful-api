const app = require('./app');
const dotenv = require('dotenv').config();

const host = process.env.APP_HOST;
const port = process.env.APP_PORT;


app.listen(port, host, ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`); })