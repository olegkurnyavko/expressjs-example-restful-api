const express      = require('express');
const adminRouter   = express.Router();
const uploadAvatar = require('../middleware/uploadAvatar');

const adminController = require('../controllers/adminController');

adminRouter.get   ('/user',                adminController.getAllUsers  );
adminRouter.get   ('/user/:userId',        adminController.getUser      );
adminRouter.delete('/user/:userId',        adminController.deleteUser   );

adminRouter.get   ('/task',                adminController.getAllTasks  );
adminRouter.get   ('/task/:taskId',        adminController.getTask      );

adminRouter.get   ('/user/:userId/task',    adminController.getUserTasks );


module.exports = adminRouter;