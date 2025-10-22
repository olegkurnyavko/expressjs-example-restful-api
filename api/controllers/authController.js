const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports.signup = async (req, res) => {

    try {
        const { email, password, name, role } = req.body;

        // Проверка на заполнение полей
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email и пароль обязательны',
                errCode: '1'
            });
        }

        // Проверка на существующего пользователя
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({
                message: 'Пользователь с таким email уже существует',
                errCode: '2'
            });
        }

        // Хэшируем пароль
        const hashedPassword = await bcrypt.hash(password, 10);

        // Создаём пользователя
        const newUser = await User.create({
            email,
            password: hashedPassword,
            name,
            role,
            is_active: true
        });

        res.json({
            message: 'Пользователь зарегистрирован',
            errCode: '0',
            data: {
                id: newUser.id,
                email: newUser.email
            }
        });
    } catch (error) {
        console.error('Ошибка при регистрации пользователя:', error);
        res.status(500).json({
            message: 'Ошибка сервера при регистрации пользователя',
            errCode: '3'
        });
    }
};


module.exports.signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Проверка обязательных полей
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email и пароль обязательны',
                errCode: '1'
            });
        }

        // Проверка пользователя
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({
                message: 'Неверный email или пароль',
                errCode: '2'
            });
        }

        // Проверка пароля
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Неверный email или пароль',
                errCode: '3'
            });
        }

        // Генерация JWT-токена
        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET, // ключ лучше хранить в .env
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Аутентификация пользователя выполнена',
            errCode: '0',
            data: {
                id: user.id,
                email: user.email,
                token
            }
        });
    } catch (error) {
        console.error('Ошибка при аутентификации:', error.message);
        res.status(500).json({
            message: `Ошибка сервера при аутентификации ${error.message}`,
            errCode: '4'
        });
    }
};

