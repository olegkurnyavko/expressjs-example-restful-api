const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        
        if (  !req.headers.authorization ) {   throw new Error("В запросе отсутствует jwt-токен");    }
        
        const token            = req.headers.authorization.split(" ")[1];
        const decodedTokenData = jwt.verify(token, process.env.JWT_SECRET);

        // Если токен валидный, функция jwt.verify() возвращает декодированный payload — то, 
        // что было записано в токен при его создании.

        // При ошибке валидации (например, подпись не совпадает или токен просрочен), jwt.verify() выбросывает исключение:
        // - JsonWebTokenError: invalid signature
        // - TokenExpiredError: jwt expired
        // - NotBeforeError: jwt not active

        req.userData           = decodedTokenData;

        next();

    } catch (error) {
        return res.status(401).json({ message: `Ошибка авторизации: ${error.message}` });
        
    }
};