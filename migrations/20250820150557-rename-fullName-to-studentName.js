'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('studentdbs', 'fullName', 'studentName');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn('studentdbs', 'studentName', 'fullName');
  }
};
