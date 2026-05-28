const student = require('./student');
const indentitycard=require('./identitycard');
const Class = require('./class');
// one to one
// student.hasOne(indentitycard);
// indentitycard.belongsTo(student);
// one to many
Class.hasMany(student);
student.belongsTo(Class);

module.exports={
    student,
    indentitycard,
    Class
}