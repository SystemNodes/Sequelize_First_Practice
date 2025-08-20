'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('studentscores', 'studentID', {
      type: Sequelize.UUID,
      allowNull: true,
     references: {model: "studentdbs",key:"id"}
});
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('studentscores', 'studentID');
  },
};
