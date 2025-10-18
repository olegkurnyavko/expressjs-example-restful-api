const express = require('express');
const morgan  = require('morgan');
const dotenv  = require('dotenv').config();

const app     = express();

const host    = process.env.APP_HOST;
const port    = process.env.APP_PORT;

app.use(morgan('combined')); // https://www.npmjs.com/package/morgan

const userRouter = express.Router();
const taskRouter = express.Router();
const authRouter = express.Router();

app.use('/api/user', userRouter);
app.use('/api/task', taskRouter);
app.use('/api/auth', authRouter);

userRouter.get   ('/',    (req, res) => { res.status(200).json({ message: 'Список всех пользователей', errCode: '0' }) } );
userRouter.get   ('/:id', (req, res) => { res.status(200).json({ message: 'Данные пользователя с выбранным id', errCode: '0' }) } );
userRouter.patch ('/:id', (req, res) => { res.status(200).json({ message: 'Данные пользователя с выбранным id изменены', errCode: '0' }) } );
userRouter.delete('/:id', (req, res) => { res.status(200).json({ message: 'Пользователь с выбранным id удален', errCode: '0' }) } );

taskRouter.post  ('/',    (req, res) => { res.status(200).json({ message: 'Задача создана', errCode: '0' }) } );
taskRouter.get   ('/',    (req, res) => { res.status(200).json({ message: 'Список всех задач', errCode: '0' }) } );
taskRouter.get   ('/:id', (req, res) => { res.status(200).json({ message: 'Данные задачи с выбранным id', errCode: '0' }) } );
taskRouter.patch ('/:id', (req, res) => { res.status(200).json({ message: 'Задача с выбранным id измненена', errCode: '0' }) } );
taskRouter.delete('/:id', (req, res) => { res.status(200).json({ message: 'Задача с выбранным id удалена', errCode: '0' }) } );

authRouter.post('/signup', (req, res) => { res.status(200).json({ message: 'Пользователь зарегистрирован', errCode: '0' }) } );
authRouter.post('/signin', (req, res) => { res.status(200).json({ message: 'Аутентификация пользователя выполнена', errCode: '0' }) } );

app.use( (req, res) => { res.status(404).json({message:'Маршрут не существует', errCode: 1}) } )

app.listen( port, host,  ()=>{  console.log(`Сервер начал прослушивать порт ${port}...`);  })