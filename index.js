const express = require('express');
const morgan  = require('morgan');
const dotenv  = require('dotenv').config();

const app     = express();

const host    = process.env.APP_HOST;
const port    = process.env.APP_PORT;

app.use(morgan('combined')); // https://www.npmjs.com/package/morgan

app.get   ('/api/user',     (req, res) => { res.status(200).json({message: 'Список пользователей', errCode: 0 })  })
app.get   ('/api/user/:id', (req, res) => { res.status(200).json({message: 'Данные пользователя получены', errCode: 0 })  })
app.patch ('/api/user/:id', (req, res) => { res.status(200).json({message: 'Данные пользователя исправлены', errCode: 0 })  })
app.delete('/api/user/:id', (req, res) => { res.status(200).json({message: 'Пользователь удален', errCode: 0 })  })

app.post  ('/api/task',     (req, res) => { res.status(200).json({message: 'Задача создана',  errCode: 0 })  })
app.get   ('/api/task',     (req, res) => { res.status(200).json({message: 'Список задач', errCode: 0 })  })
app.get   ('/api/task/:id', (req, res) => { res.status(200).json({message: 'Данные задачи получены', errCode: 0 })  })
app.patch ('/api/task/:id', (req, res) => { res.status(200).json({message: 'Данные задачи исправлены', errCode: 0 })  })
app.delete('/api/task/:id', (req, res) => { res.status(200).json({message: 'Задача удалена', errCode: 0 })  })

app.post  ('/api/auth/signup', (req, res) => { res.status(200).json({message: 'Пользователь зарегистрирован',  errCode: 0 })  })
app.post  ('/api/auth/signin', (req, res) => { res.status(200).json({message: 'Аутентификация пользователя выполнена',  errCode: 0 })  })

app.use( (req, res) => { res.status(404).json({message:'Маршрут не существует', errCode: 1}) } )

app.listen( port, host,  ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`);  })