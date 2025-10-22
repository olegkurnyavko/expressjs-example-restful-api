const express      = require('express');
const meRouter   = express.Router();
const uploadAvatar = require('../middleware/uploadAvatar');

const meController = require('../controllers/meController');

meRouter.get   ('/:userId',        meController.getProfile      );
meRouter.patch ('/:userId',        meController.updateProfile   );
meRouter.delete('/:userId',        meController.deleteProfile   );
meRouter.post  ('/:userId/upload', uploadAvatar, meController.uploadAvatar);

meRouter.post  ('/:userId/task',         meController.createUserTask  );
meRouter.get   ('/:userId/task',         meController.getAllUserTasks );
meRouter.get   ('/:userId/task/:taskId', meController.getUserTask     );
meRouter.patch ('/:userId/task/:taskId', meController.updateUserTask  );
meRouter.delete('/:userId/task/:taskId', meController.deleteUserTask  );

module.exports = meRouter;