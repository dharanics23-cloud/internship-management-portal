const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Certificate = sequelize.define('Certificate', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  internship_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  file_path: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  file_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('submitted', 'approved', 'resubmit'),
    defaultValue: 'submitted',
  },
}, {
  tableName: 'certificates',
  timestamps: true,
  createdAt: 'uploaded_at',
  updatedAt: false,
});

module.exports = Certificate;