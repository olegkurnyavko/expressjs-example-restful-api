const adminRouter = require('./routes/admin');
const meRouter    = require('./routes/me');
const authRouter  = require('./routes/auth');

module.exports = (app) => {

    app.use('/api/admin', adminRouter);
    app.use('/api/me',    meRouter);
    app.use('/api/auth',  authRouter);

    app.use((req, res) => { res.status(404).json({ message: 'Маршрут не существует', errCode: 1 }) })

}

