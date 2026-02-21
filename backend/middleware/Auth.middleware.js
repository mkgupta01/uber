const userModel = require("../models/user.model");
const jwt = require('jsonwebtoken') 
const bcrypt = require('bcrypt')
const blacklistModel = require("../models/blacklistToken.model");
const captainModel = require("../models/captain.model");

module.exports.authenticateToken = async(req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Access denied." });
    }

    const isBlacklisted = await blacklistModel.findOne({ token });
    
    if (isBlacklisted) {
        return res.status(401).json({ message: "Unauthorized access." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        const user = await userModel.findById(decoded._id);

        req.user = user;
        return next();

    } catch (error) {
        res.status(401).json({ message: "Unauthorized access." });
    }

}

module.exports.authCaptain = async(req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Access denied." });
    }

    const isBlacklisted = await blacklistModel.findOne({ token });
    
    if (isBlacklisted) {
        return res.status(401).json({ message: "Unauthorized access." });
    }   

    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        const captain = await captainModel.findById(decoded._id);

        req.captain = captain;
        return next();

    }
    catch (error) {
        res.status(401).json({ message: "Unauthorized access." });
    }

        
    
}
