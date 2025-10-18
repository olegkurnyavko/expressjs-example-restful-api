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
    
    await queryInterface.bulkInsert('users', [
      {
        email: 'john@domain.com',
        password: '123',
        name: 'John',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'jane@domain.com', 
        password: '123',
        name: 'Jane',
        is_active: true, 
        createdAt: new Date(), 
        updatedAt: new Date()
      },
      {
        email: 'ann@domain.com', 
        password: '123', 
        name: 'Ann',
        is_active: true, 
        createdAt: new Date(), 
        updatedAt: new Date()
      },
      {
        email: 'tom@domain.com', 
        password: '123',
        name: 'Tom',
        is_active: true, 
        createdAt: new Date(), 
        updatedAt: new Date()
      }
    ], {});

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete('users', null, {});
  }
};
