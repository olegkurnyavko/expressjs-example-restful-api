const { Task, User } = require('../models'); // импортируем модели User и Task


module.exports.getAllUsers = async (req, res) => {
    try {
        
        if (req.userData.role != 'admin') {
            const err = new Error("доступ запрещен");
            err.code  = 403;
            throw err;
        };

        const users = await User.findAll({
            attributes: ['id', 'email', 'password', 'is_active'] // выбираем только нужные поля
        });

        res.json({
            message: 'Список всех пользователей',
            errCode: '0',
            data: users
        });
    } catch (error) {
        
        let statusCode = 500;
        if (error.code == 403) {  statusCode = error.code  }
        
        res.status(statusCode).json({
            message: `Ошибка при получении пользователей: ${error.message}`,
            errCode: '1'
        });
    }
};


module.exports.getUser = async (req, res) => {
    try {

        if (req.userData.role != 'admin') {
            const err = new Error("доступ запрещен");
            err.code = 403;
            throw err;
        };

        const { userId } = req.params; // получаем id из URL
        const user = await User.findByPk(userId, {
            attributes: ['id', 'email', 'password', 'is_active'] // выбираем нужные поля
        });

        if (!user) {
            return res.status(404).json({
                message: `Пользователь с id=${userId} не найден`,
                errCode: '1'
            });
        }

        res.json({
            message: `Данные пользователя с id=${userId}`,
            errCode: '0',
            data: user
        });
    } catch (error) {

        let statusCode = 500;
        if (error.code == 403) { statusCode = error.code }

        res.status(statusCode).json({
            message: `Ошибка при получении пользователя: ${error.message}`,
            errCode: '2'
        });

    }
};


module.exports.deleteUser = async (req, res) => {
    try {

        if (req.userData.role != 'admin') {
            const err = new Error("доступ запрещен");
            err.code = 403;
            throw err;
        };

        const { userId } = req.params; // берём id из URL (/users/:id)

        // Ищем пользователя
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                message: 'Пользователь не найден',
                errCode: '1'
            });
        }

        // Удаляем
        await user.destroy();

        res.json({
            message: 'Пользователь с выбранным id удален',
            errCode: '0'
        });
    } catch (error) {

        let statusCode = 500;
        if (error.code == 403) { statusCode = error.code }

        res.status(statusCode).json({
            message: `Ошибка сервера при удалении пользователя: ${error.message}`,
            errCode: '3'
        });

    }
};


// -----------------------------------------------------
module.exports.getAllTasks = async (req, res) => {
    try {

        if (req.userData.role != 'admin') {
            const err = new Error("доступ запрещен");
            err.code = 403;
            throw err;
        };

        const tasks = await Task.findAll({
            attributes: ['id', 'title', 'description', 'status', 'priority', 'due_date'], // нужные поля
            include: [
                {
                    model: User,
                    as: 'user', // 🔹 alias должен совпадать с ассоциацией
                    attributes: ['id', 'email'] // добавляем данные о пользователе (исполнителе задачи)
                }
            ]
        });

        res.json({
            message: 'Список всех задач',
            errCode: '0',
            data: tasks
        });
    } catch (error) {

        let statusCode = 500;
        if (error.code == 403) { statusCode = error.code }

        res.status(statusCode).json({
            message: `Ошибка сервера при получении задач: ${error.message}`,
            errCode: '4'
        });

    }
};


module.exports.getTask = async (req, res) => {
    try {

        if (req.userData.role != 'admin') {
            const err = new Error("доступ запрещен");
            err.code = 403;
            throw err;
        };

        const { taskId } = req.params; // id задачи из URL

        const task = await Task.findByPk(taskId, {
            attributes: ['id', 'title', 'description', 'status', 'priority', 'due_date'],
            include: [
                {
                    model: User,
                    as: 'user', // 🔹 alias должен совпадать с ассоциацией
                    attributes: ['id', 'email'] // данные исполнителя
                }
            ]
        });

        if (!task) {
            return res.status(404).json({
                message: 'Задача не найдена',
                errCode: '1'
            });
        }

        res.json({
            message: 'Данные задачи с выбранным id',
            errCode: '0',
            data: task
        });
    } catch (error) {
        
        let statusCode = 500;
        if (error.code == 403) { statusCode = error.code }

        res.status(statusCode).json({
            message: `Ошибка сервера при получении задачи: ${error.message}`,
            errCode: '5'
        });

    }
};


module.exports.getUserTasks = async (req, res) => {
    try {

        if (req.userData.role != 'admin') {
            const err = new Error("доступ запрещен");
            err.code = 403;
            throw err;
        };

        const { userId } = req.params; // id задачи из URL

        const tasks = await Task.findAll({
            attributes: ['id', 'title', 'description', 'status', 'priority', 'due_date'], // нужные поля
            where: { user_id: userId },
            include: [
                {
                    model: User,
                    as: 'user', //    alias должен совпадать с ассоциацией
                    attributes: ['id', 'email'] // добавляем данные о пользователе (исполнителе задачи)
                }
            ]
        });

        res.json({
            message: 'Список всех задач выбранного пользователя',
            errCode: '0',
            data: tasks
        });
    } catch (error) {

        let statusCode = 500;
        if (error.code == 403) { statusCode = error.code }

        res.status(statusCode).json({
            message: `Ошибка сервера при получении задач: ${error.message}`,
            errCode: '6'
        });

    }
};




