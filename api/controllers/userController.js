module.exports.getAllUsers = (req, res) => { res.json({ message: 'Список всех пользователей', errCode: '0' }) }
module.exports.getUser     = (req, res) => { res.json({ message: 'Данные пользователя с выбранным id', errCode: '0' }) }
module.exports.updateUser  = (req, res) => { res.json({ message: 'Данные пользователя с выбранным id изменены', errCode: '0' }) }
module.exports.deleteUser  = (req, res) => { res.json({ message: 'Пользователь с выбранным id удален', errCode: '0' }) } 
