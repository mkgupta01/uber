const userModel = require('../models/user.model1')
const userService = require('../Db/services/user.services')
const { validationResult } = require('express-validator')

module.exports.RegisterUser = async(req, res, next) => {
    const errors = validationResult(req)
    
    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array()})
    }

    const { firstName, lastName, email, password } = req.body
    const hashedPassword = await userModel.hashPassword(password)

    try {
        const user = await userService.createUser({
            firstName, lastName, email, password : hashedPassword
        })
        
    } catch (error) {
        next(error)
    }

    const token = user.generateAuthToken()
    res.status(201).json({message : "User created successfully", user, token})
}