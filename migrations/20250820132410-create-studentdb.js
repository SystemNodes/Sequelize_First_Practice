'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('studentdbs', 'stateOfOrigin', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn('studentdbs', 'nationality', {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('studentdbs', 'nationality');
    await queryInterface.removeColumn('studentdbs', 'stateOfOrigin');
  },
};