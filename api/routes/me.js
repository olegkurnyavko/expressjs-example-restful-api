const express      = require('express');
const meRouter   = express.Router();
const uploadAvatar = require('../middleware/uploadAvatar');

const meController = require('../controllers/meController');

// В данных запросах id пользователя, для которого нужно получить данные, создать/изменить
// задачу и т.п. берется из токена

meRouter.get   ('/',       meController.getProfile      );
meRouter.patch ('/',       meController.updateProfile   );
meRouter.delete('/',       meController.deleteProfile   );
meRouter.post  ('/upload', uploadAvatar, meController.uploadAvatar);
meRouter.delete('/upload', uploadAvatar, meController.deleteAvatar);

meRouter.post  ('/task',         meController.createUserTask   );
meRouter.get   ('/task',         meController.getAllUserTasks  );
meRouter.get   ('/task/:taskId', meController.getUserTask      );
meRouter.patch ('/task/:taskId', meController.updateUserTask   );
meRouter.delete('/task/:taskId', meController.deleteUserTask   );

module.exports = meRouter;