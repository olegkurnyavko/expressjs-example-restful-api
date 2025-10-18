const express = require('express');
const morgan  = require('morgan');

const app     = express(); 

app.use(morgan('combined')); // https://www.npmjs.com/package/morgan

const userRouter = require('./api/routes/user');
const taskRouter = require('./api/routes/task');
const authRouter = require('./api/routes/auth');

app.use('/api/user', userRouter);
app.use('/api/task', taskRouter);
app.use('/api/auth', authRouter);

app.use((req, res) => { res.status(404).json({ message: 'Маршрут не существует', errCode: 1 }) })

module.exports = app;