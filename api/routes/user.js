const express      = require('express');
const userRouter   = express.Router();
const uploadAvatar = require('../middleware/uploadAvatar');

const userController = require('../controllers/userController');

userRouter.get   ('/',           userController.getAllUsers  );
userRouter.get   ('/:id',        userController.getUser      );
userRouter.patch ('/:id',        userController.updateUser   );
userRouter.delete('/:id',        userController.deleteUser   );
userRouter.post  ('/:id/upload', uploadAvatar, userController.uploadAvatar );

module.exports = userRouter;