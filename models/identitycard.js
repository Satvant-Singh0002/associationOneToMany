const {Sequelize,DataTypes}=require('sequelize');
const  sequelize=require('../utils/db-connection');

const Identitycard=sequelize.define('identitycard',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        
    },
    cardNumber:{
        type:DataTypes.INTEGER,
        unique:true,
        allowNull:true
    }
})
module.exports=Identitycard;