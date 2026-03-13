
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const user = sequelize.define('userData', {
    contact: {
        type:DataTypes.STRING,
        allowNull: true,
        unique: true

    },
    isVerified: {
        type:DataTypes.BOOLEAN,
        defaultValue:false

    }
})

module.exports=user;