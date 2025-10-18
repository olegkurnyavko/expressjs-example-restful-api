module.exports.getAllTasks = (req, res) => { res.json({ message: 'Список всех задач', errCode: '0' }) }
module.exports.createTask  = (req, res) => { res.json({ message: 'Задача создана', errCode: '0' })    }  
module.exports.getTask     = (req, res) => { res.json({ message: 'Данные задачи с выбранным id', errCode: '0' }) }  
module.exports.updateTask  = (req, res) => { res.json({ message: 'Задача с выбранным id измненена', errCode: '0' }) }  
module.exports.deleteTask  = (req, res) => { res.json({ message: 'Задача с выбранным id удалена', errCode: '0' }) } 