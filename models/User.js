const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false // Make sure we always pass this
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,     // Email must be unique
    validate: {
      isEmail: true   // Optional but helps catch format errors
    }
  }
});

module.exports = User;
