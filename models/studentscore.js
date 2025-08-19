'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class studentscore extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  studentscore.init({
    punctuality: DataTypes.INTEGER,
    present: DataTypes.BOOLEAN,
    absent: DataTypes.BOOLEAN,
    totalscore: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'studentscore',
  });
  return studentscore;
};