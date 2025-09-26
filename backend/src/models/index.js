const { sequelize } = require('../config/database');
const User = require('./user.model');
const Internship = require('./internship.model');
const WorkLog = require('./work_log.model');
const Certificate = require('./certificate.model');

// Define associations
User.hasMany(Internship, { foreignKey: 'student_id' });
Internship.belongsTo(User, { foreignKey: 'student_id' });

Internship.hasMany(WorkLog, { foreignKey: 'internship_id' });
WorkLog.belongsTo(Internship, { foreignKey: 'internship_id' });

Internship.hasOne(Certificate, { foreignKey: 'internship_id' });
Certificate.belongsTo(Internship, { foreignKey: 'internship_id' });

// Sync all models with the database
const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true }); // This safely alters tables without dropping them
    console.log("🔄 All models were synchronized successfully.");
  } catch (error) {
    console.error('❌ Error synchronizing models:', error);
  }
};

module.exports = { User, Internship, WorkLog, Certificate, syncModels };