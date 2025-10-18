const express = require('express');
const taskRouter = express.Router();

const taskController = require('../controllers/taskController');


taskRouter.get   ('/',    taskController.getAllTasks );
taskRouter.post  ('/',    taskController.createTask  );
taskRouter.get   ('/:id', taskController.getTask     );
taskRouter.patch ('/:id', taskController.updateTask  );
taskRouter.delete('/:id', taskController.deleteTask  );


module.exports = taskRouter;

