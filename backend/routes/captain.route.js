const express = require('express')
const router = express.Router()
const { body } = require("express-validator")

const captainController = require('../controller/captain.controller')
const authMiddleware = require('../middleware/Auth.middleware')

router.post('/register', [
    body('email').isEmail().withMessage('Invalid email'),
    body('fullname.firstname').isLength({min: 3}).withMessage("Firstname must be 3 character long"),
    body('password').isLength({min : 6}).withMessage("Must be at least 6 charcter long"),
    body('vehicles.color').isLength({min: 3}).withMessage("Color must be 3 character long"),
    body('vehicles.plate').isLength({min: 3}).withMessage("Plate must be 3 character long"),
    body('vehicles.capacity').isInt({min: 1}).withMessage("Capacity must be at least 1"),
    body('vehicles.type').isIn(['car', 'motorcycle', 'auto']).withMessage("Type must be car, motorcycle or auto")
], captainController.RegisterCaptain)

router.post('/login', [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({min : 6}).withMessage("Must be at least 6 charcter long")
], captainController.LoginCaptain)

router.get('/captainprofile', authMiddleware.authCaptain, (req, res) => {
    captainController.captainProfile(req, res)
})

router.get('/logout', authMiddleware.authCaptain, (req, res) => {
    captainController.logout(req, res)
})

module.exports = router