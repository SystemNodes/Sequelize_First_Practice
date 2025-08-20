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
  };

  const {v4: uuidv4} = require("uuid");
  
  studentscore.init({
    id: {type: DataTypes.UUID, primaryKey: true, defaultValue: uuidv4},
    punctuality: DataTypes.INTEGER,
    present: DataTypes.BOOLEAN,
    absent: DataTypes.BOOLEAN,
    totalscore: DataTypes.INTEGER,
    studentID: {type: DataTypes.UUID}
  }, {
    sequelize,
    modelName: 'studentscore',
  });
  return studentscore;
};