const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Internship = sequelize.define('Internship', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  student_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  company_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  start_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  offer_letter_path: {
    type: DataTypes.STRING,
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected', 'ongoing', 'completed'),
    defaultValue: 'pending',
  },
}, {
  tableName: 'internships',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Internship;