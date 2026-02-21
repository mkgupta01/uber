const mongoose = require("mongoose");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')


const userSchema = new mongoose.Schema({
    fullname: {
        firstname : {
            type : String,
            required: true,
            minLength : [3, 'First name required']
        },
        lastname : {
            type : String,
            required : true
        }
    },
    email:{
        type : String,
        required : true,
        unique: true,
        minLength: [5, "Email must be 5 characters"]
    },
    password:{
        type : String,
        required : true,
        minLength: [8, "Password must be 8 characters"],
        select : false
    },
    socketId:{
        type: String,
    }
})

userSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({_id : this._id}, process.env.JWT_TOKEN, { expiresIn: '24h' })
    return token
}

userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}

userSchema.statics.hashPassword =  async function (password) {
    return await bcrypt.hash(password, 10)
}


const userModel = mongoose.model('User', userSchema)

module.exports = userModel
