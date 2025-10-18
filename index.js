const express = require('express');

const app     = express();

const port    = 3000;
const host    = '127.0.0.1';

app.get('/', (req, res) => { res.status(200).send('Привет!') })
app.use( (req, res) => { res.status(404).send('404 - страница не найдена.') } )

app.listen( port, host,  ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`);  })