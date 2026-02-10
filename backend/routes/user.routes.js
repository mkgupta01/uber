const express = require('express')
const router = express.Router()
const { body } = require("express-validator")
const userController = require('../controller/user.controller')

router.post('/register', [
    body('email').isEmail().withMessage('Invalid email'),
    body('fullname.firstname').isLength({min: 3}).withMessage("Firstname must be 3 character long"),
    body('password').isLength({min : 6}).withMessage("Must be at least 6 charcter long")
], userController.RegisterUser)



module.exports = router