const captainModel = require("../models/captain.model");
const captainServices = require("../Db/services/captain.services")
const { validationResult } = require("express-validator")
const blacklistModel = require("../models/blacklistToken.model");

module.exports.RegisterCaptain = async (req, res) => { 
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    const { fullname, email, password, vehicles } = req.body;

    const hashedPassword = await captainModel.hashPassword(password)

    const captain = await captainServices.createCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashedPassword,
        color: vehicles.color,
        capacity: vehicles.capacity,
        plate: vehicles.plate,
        type: vehicles.type
    })

    const token = captain.generateAuthToken(captain._id)

    res.status(201).json({ message: "Captain registered successfully", captain, token })
}

module.exports.LoginCaptain = async (req, res) => {
    const errors = validationResult(req)
    
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body

    const captain = await captainModel.findOne({ email }).select("+password")

    if (!captain) {
        return res.status(401).json({ message: "Invalid email or password" })
    }   

    const isPasswordValid = await captain.comparePassword(password)

    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password" })
    }

    const token = captain.generateAuthToken(captain._id)
    res.cookie("token", token)
    res.status(200).json({ message: "Login successful", captain, token })
}
    
module.exports.captainProfile = async (req, res) => {
    const captain = req.captain
    res.status(200).json({ captain })
}

module.exports.logout = async (req, res) => {
    res.clearCookie("token")

    const token = req.cookies.token || req.headers.authorization.split(" ")[1];
    await blacklistModel.create({ token });

    res.status(200).json({ message: "Logout successful" })
}
    
