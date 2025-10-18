const { sequelize } = require('../api/models');

module.exports = async () => {

    // Протестируем подключение
    await sequelize
        .authenticate()
        .then(() => console.log('Подключение к БД MySQL выполнено...'))
        .catch((err) => console.error('Невозможно подключиться к БД MySQL:', err.message));


    // Синхронизируем БД
    // await sequelize.sync({ force: true }).then(() => { console.log('База данных синхронизирована...'); })

    await sequelize.sync({ alter: true })
        .then(() => { console.log('База данных синхронизирована...'); })
        .catch((err) => console.error('Невозможно подключиться к БД MySQL:', err.message));

};
