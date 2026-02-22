const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

// console.log("passport-local-mongoose:", passportLocalMongoose);
// console.log("type:", typeof passportLocalMongoose);

const userSchema = new Schema({
    email:{
        type: String,
        required:true
    }
});

userSchema.plugin(passportLocalMongoose, {
    username: "email"
});

module.exports = mongoose.model('User', userSchema);