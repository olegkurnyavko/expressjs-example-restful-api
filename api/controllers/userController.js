const { User } = require('../models'); // импорт модели User

module.exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'email', 'password', 'is_active'] // выбираем только нужные поля
        });

        res.json({
            message: 'Список всех пользователей',
            errCode: '0',
            data: users
        });
    } catch (error) {
        console.error('Ошибка при получении пользователей:', error.message);
        res.status(500).json({
            message: error.message,
            errCode: '1'
        });
    }
};


module.exports.getUser = async (req, res) => {
    try {
        const { id } = req.params; // получаем id из URL
        const user = await User.findByPk(id, {
            attributes: ['id', 'email', 'password', 'is_active'] // выбираем нужные поля
        });

        if (!user) {
            return res.status(404).json({
                message: `Пользователь с id=${id} не найден`,
                errCode: '1'
            });
        }

        res.json({
            message: `Данные пользователя с id=${id}`,
            errCode: '0',
            data: user
        });
    } catch (error) {
        console.error('Ошибка при получении пользователя:', error.message);
        res.status(500).json({
            message: error.message,
            errCode: '2'
        });
    }
};


module.exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params; // id пользователя из URL
        const { email, password, name, is_active } = req.body;

        // Проверяем, существует ли пользователь
        const user = await User.findByPk(id);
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
            message: error.message,
            errCode: '2'
        });
    }
};


module.exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params; // берём id из URL (/users/:id)

        // Ищем пользователя
        const user = await User.findByPk(id);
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
        console.error('Ошибка при удалении пользователя:', error);
        res.status(500).json({
            message: 'Ошибка сервера при удалении пользователя',
            errCode: '2'
        });
    }
};


module.exports.uploadAvatar = async (req, res) => {
    try {
        const { id } = req.params; // id пользователя из URL
        const avatar = req.file;

        const avatarPath = req.file ? `/uploads/${avatar.filename}` : null;
        

        // Проверяем, существует ли пользователь
        const user = await User.findByPk(id);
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
            message: error.message,
            errCode: '2'
        });
    }
};

