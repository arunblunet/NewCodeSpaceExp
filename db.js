// db.js
require('dotenv').config();
const { Sequelize } = require('sequelize');

require('dotenv').config();
console.log('DATABASE_URL:', process.env.DATABASE_URL);


const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false },
  },
  logging: false,
});

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Connected to Neon PostgreSQL successfully!');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);
  }
}

testConnection();

module.exports = sequelize;
