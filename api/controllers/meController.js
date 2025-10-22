const { Task, User } = require('../models'); // импортируем модели User и Task


module.exports.getProfile = async (req, res) => {
    try {
        const { userId } = req.userData; // получаем id из токена
        const user = await User.findByPk(userId, {
            attributes: ['id', 'email', 'password', 'is_active'], // выбираем нужные поля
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
        console.error('Ошибка при получении пользователя:', error.message);
        res.status(500).json({
            message: `Ошибка при получении пользователя: ${error.message}`,
            errCode: '1'
        });
    }
};


module.exports.updateProfile = async (req, res) => {
    try {
        const { userId } = req.userData; // получаем id из токена
        const { email, password, name, is_active } = req.body;

        // Проверяем, существует ли пользователь
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                message: 'Пользователь не найден',
                errCode: '1'
            });
        }

        // Обновляем поля (только те, что переданы)
        await user.update({
            email: email ?? user.email,
            password: password ?? user.password,
            name: name ?? user.name,
            is_active: is_active ?? user.is_active
        });

        res.json({
            message: 'Данные пользователя с выбранным id изменены',
            errCode: '0',
            data: user
        });
    } catch (error) {
        console.error('Ошибка при обновлении пользователя:', error.message);
        res.status(500).json({
            message: `Ошибка при обновлении пользователя: ${error.message}`,
            errCode: '2'
        });
    }
};


module.exports.deleteProfile = async (req, res) => {
    try {
        const { userId } = req.userData; // получаем id из токена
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
        res.status(500).json({
            message: `Ошибка сервера при удалении пользователя: ${error.message}`,
            errCode: '3'
        });
    }
};


module.exports.uploadAvatar = async (req, res) => {
    try {
        const { userId } = req.userData; // получаем id из токена
        const avatar = req.file;

        const avatarPath = req.file ? `/uploads/${avatar.filename}` : null;


        // Проверяем, существует ли пользователь
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                message: 'Пользователь не найден',
                errCode: '1'
            });
        }

        // Записываем путь к аватару в БД
        await user.update({
            avatar_path: avatarPath,
        });

        res.json({
            message: 'Аватар пользователя с выбранным id загружен',
            errCode: '0',
            data: user
        });
    } catch (error) {

        console.error('Ошибка при загрузке аватара пользователя:', error.message);
        res.status(500).json({
            message: `Ошибка при загрузке аватара пользователя: ${error.message}`,
            errCode: '4'
        });

    }
};

module.exports.deleteAvatar = async (req, res) => {
    try {
        const { userId } = req.userData; // получаем id из токена

        // Проверяем, существует ли пользователь
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                message: 'Пользователь не найден',
                errCode: '1'
            });
        }

        // Записываем путь к аватару в БД
        await user.update({
            avatar_path: '',
        });

        res.json({
            message: 'Аватар пользователя с выбранным id удален',
            errCode: '0',
            data: user
        });
    } catch (error) {

        console.error('Ошибка при удалении аватара пользователя:', error.message);
        res.status(500).json({
            message: `Ошибка при удалении аватара пользователя: ${error.message}`,
            errCode: '5'
        });

    }
};

// ==========================================


module.exports.createUserTask = async (req, res) => {
    try {
        const { title, description, status, priority, due_date } = req.body;

        const { userId } = req.userData; // получаем id из токена

        // Проверка обязательных полей
        if (!title || !userId) {
            return res.status(400).json({
                message: 'Необходимо указать хотя бы title и user_id',
                errCode: '1'
            });
        }

        // Создание задачи
        const task = await Task.create({
            title,
            description,
            status: status || 'new',
            priority: priority || 'medium',
            due_date,
            user_id: userId
        });

        res.status(201).json({
            message: 'Задача создана',
            errCode: '0',
            data: task
        });
    } catch (error) {
        console.error('Ошибка при создании задачи:', error.message);
        res.status(500).json({
            message: `Ошибка сервера при создании задачи: ${error.message}`,
            errCode: '6'
        });
    }
};


module.exports.getAllUserTasks = async (req, res) => {
    try {
        const { userId } = req.userData; // получаем id из токена
        const tasks = await Task.findAll({
            attributes: ['id', 'title', 'description', 'status', 'priority', 'due_date'], // нужные поля
            where: { user_id: userId }, //    фильтруем по userId
            include: [
                {
                    model: User,
                    as: 'user', //    alias должен совпадать с ассоциацией
                    attributes: ['id', 'email'] // добавляем данные о пользователе (исполнителе задачи)
                }
            ]
        });

        res.json({
            message: 'Список всех задач пользователя',
            errCode: '0',
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            message: `Ошибка сервера при получении задач: ${error.message}`,
            errCode: '7'
        });
    }
};


module.exports.getUserTask = async (req, res) => {
    try {
        const { taskId } = req.params;   // id задачи из URL
        const { userId } = req.userData; // получаем id из токена
        const task = await Task.findOne({
            where: { id: taskId, user_id: userId },
            attributes: ['id', 'title', 'description', 'status', 'priority', 'due_date'],
            include: [
                {
                    model: User,
                    as: 'user', //    alias должен совпадать с ассоциацией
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

        console.error('Ошибка при получении задачи:', error);
        res.status(500).json({
            message: `Ошибка сервера при получении задачи: ${error.message}`,
            errCode: '8'
        });

    }
};


module.exports.updateUserTask = async (req, res) => {
    try {
        const { taskId } = req.params; // id задачи из URL
        const { userId } = req.userData; // получаем id из токена
        const { title, description, status, priority, dueDate } = req.body;

        // Проверяем, существует ли задача
        const task = await Task.findOne({
            where: { id: taskId, user_id: userId }
        });

        if (!task) {
            return res.status(404).json({
                message: 'Задача не найдена',
                errCode: '1'
            });
        }

        // Обновляем поля (только те, что пришли в body)
        await task.update({
            title: title ?? task.title,
            description: description ?? task.description,
            status: status ?? task.status,
            priority: priority ?? task.priority,
            due_date: dueDate ?? task.due_date,
        });

        res.json({
            message: 'Задача с выбранным id изменена',
            errCode: '0',
            data: task
        });
    } catch (error) {

        console.error('Ошибка при обновлении задачи:', error);
        res.status(500).json({
            message: 'Ошибка сервера при обновлении задачи',
            errCode: '9'
        });

    }
};


module.exports.deleteUserTask = async (req, res) => {
    try {
        const { taskId } = req.params;   // id задачи из URL (/task/:id)
        const { userId } = req.userData; // получаем id из токена
        // Проверяем, существует ли задача
        const task = await Task.findOne({
            where: { id: taskId, user_id: userId }
        });
        if (!task) {
            return res.status(404).json({
                message: 'Задача не найдена',
                errCode: '1'
            });
        }

        // Удаляем задачу
        await task.destroy();

        res.json({
            message: 'Задача с выбранным id удалена',
            errCode: '0'
        });
    } catch (error) {
        console.error('Ошибка при удалении задачи:', error);
        res.status(500).json({
            message: `Ошибка сервера при удалении задачи: ${error.message}`,
            errCode: '10'
        });
    }
};

