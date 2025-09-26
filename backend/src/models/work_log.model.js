const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const WorkLog = sequelize.define('WorkLog', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  internship_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  log_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  hours_spent: {
    type: DataTypes.DECIMAL(4, 2),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  challenges: {
    type: DataTypes.TEXT,
  },
  quality_score: {
    type: DataTypes.DECIMAL(3, 2),
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'), // Simplified for clarity
    defaultValue: 'pending', // The default for any new log
  },
}, {
  tableName: 'work_logs',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = WorkLog;