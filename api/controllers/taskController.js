const { Task, User } = require('../models'); // импортируем модели

module.exports.getAllTasks = async (req, res) => {
    try {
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
        console.error('Ошибка при получении задач:', error);
        res.status(500).json({
            message: 'Ошибка сервера при получении задач',
            errCode: '1'
        });
    }
};


module.exports.createTask = async (req, res) => {
    try {
        const { title, description, status, priority, due_date, user_id } = req.body;

        // Проверка обязательных полей
        if (!title || !user_id) {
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
            user_id
        });

        res.status(201).json({
            message: 'Задача создана',
            errCode: '0',
            data: task
        });
    } catch (error) {
        console.error('Ошибка при создании задачи:', error);
        res.status(500).json({
            message: 'Ошибка сервера при создании задачи',
            errCode: '2'
        });
    }
};


module.exports.getTask = async (req, res) => {
    try {
        const { id } = req.params; // id задачи из URL

        const task = await Task.findByPk(id, {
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
        console.error('Ошибка при получении задачи:', error);
        res.status(500).json({
            message: 'Ошибка сервера при получении задачи',
            errCode: '2'
        });
    }
};


module.exports.updateTask = async (req, res) => {
    try {
        const { id } = req.params; // id задачи из URL
        const { title, description, status, priority, due_date, user_id } = req.body;

        // Проверяем, существует ли задача
        const task = await Task.findByPk(id);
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
            due_date: due_date ?? task.due_date,
            user_id: user_id ?? task.user_id,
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
            errCode: '2'
        });
    }
};


module.exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params; // id задачи из URL (/tasks/:id)

        // Проверяем, существует ли задача
        const task = await Task.findByPk(id);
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
            message: 'Ошибка сервера при удалении задачи',
            errCode: '2'
        });
    }
};

