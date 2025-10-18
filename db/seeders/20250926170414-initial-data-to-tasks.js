'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    
    await queryInterface.bulkInsert('tasks', [
      {
        title: 'Setup project structure',
        description: 'Create initial folders and files for the task manager',
        status: 'done',
        priority: 'high',
        user_id: 2,
        due_date: new Date(new Date().setDate(new Date().getDate() + 7)),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Implement authentication',
        description: 'Add login and registration functionality',
        status: 'in_progress',
        priority: 'high',
        user_id: 3,
        due_date: new Date(new Date().setDate(new Date().getDate() + 14)),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Write documentation',
        description: 'Create README and API documentation',
        status: 'new',
        priority: 'medium',
        user_id: 1,
        due_date: new Date(new Date().setDate(new Date().getDate() + 30)),
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ], {});

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete('tasks', null, {});
  }
};
