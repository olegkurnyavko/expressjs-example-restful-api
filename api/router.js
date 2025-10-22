const adminRouter = require('./routes/admin');
const meRouter    = require('./routes/me');
const authRouter  = require('./routes/auth');

const checkAuth   = require('./middleware/checkAuth')

module.exports = (app) => {

    app.use('/api/admin', checkAuth, adminRouter);
    app.use('/api/me',    checkAuth, meRouter   );
    app.use('/api/auth',             authRouter );

    app.use((req, res) => { res.status(404).json({ message: 'Маршрут не существует', errCode: 1 }) })

}

