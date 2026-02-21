const express = require('express')
const router = express.Router()
const { body } = require("express-validator")
const userController = require('../controller/user.controller')
const authMiddleware = require("../middleware/Auth.middleware");

router.post('/register', [
    body('email').isEmail().withMessage('Invalid email'),
    body('fullname.firstname').isLength({min: 3}).withMessage("Firstname must be 3 character long"),
    body('password').isLength({min : 6}).withMessage("Must be at least 6 charcter long")
], userController.RegisterUser)


router.post('/login', [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({min : 6}).withMessage("Must be at least 6 charcter long")
], userController.LoginUser)

router.get('/profile', authMiddleware.authenticateToken, (req, res) => {
    userController.getProfile(req, res)
})

router.get('/logout', authMiddleware.authenticateToken, (req, res) => {
    userController.logoutUser(req, res)
})


module.exports = router