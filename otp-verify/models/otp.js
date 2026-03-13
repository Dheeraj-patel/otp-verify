const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const otp = sequelize.define('otp', {
    contact: {
        type: DataTypes.STRING,
        allowNull: false
    },
    otp: {
        type: DataTypes.STRING,
        allowNull: false
    },
    expireAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
});

module.exports = otp;