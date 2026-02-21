const mongoose = require('mongoose')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const captainSchema = new mongoose.Schema({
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
        lowercase: true,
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
    },
    status:{
        type: String,
        enum: ['active', 'inactive'],
        default: 'inactive'
    },
    vehicles: {
        color: {
            type: String,
            required: true,
            minLength: [3, "Color must be at least 3 characters"]
        },
        plate: {
            type: String,
            required: true,
            unique: true,
        },
        capacity:{
            type: Number,
            required: true,
            min: [1, "Capacity must be at least 1"] 
        },
        type: {
            type: String,
            required: true,
            enum: ['car', 'motorcycle', 'auto']
        }
    },
    location:{
        lat: {
            type: Number,
        },
        lng: {
            type: Number,     
        }
    }
})

captainSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({_id : this._id}, process.env.JWT_TOKEN, { expiresIn: '24h' })
    return token
}

captainSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}

captainSchema.statics.hashPassword =  async function (password) {
    return await bcrypt.hash(password, 10)
}


const captainModel = mongoose.model('Captain', captainSchema)

module.exports = captainModel
