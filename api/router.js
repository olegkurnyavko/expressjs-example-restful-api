const userRouter = require('./routes/user');
const taskRouter = require('./routes/task');
const authRouter = require('./routes/auth');

module.exports = (app) => {

    app.use('/api/user', userRouter);
    app.use('/api/task', taskRouter);
    app.use('/api/auth', authRouter);

    app.use( (req, res) => { res.status(404).json({message:'Маршрут не существует', errCode: 1}) } )

}
