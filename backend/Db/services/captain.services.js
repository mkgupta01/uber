const captainModel = require("../../models/captain.model");

module.exports.createCaptain = async ({ firstname, lastname, email, password, color, capacity, plate, type }) => {
    if (!firstname || !email || !password || !color || !capacity || !plate || !type) {
        throw new Error("All fields are required");
    }

    const existingCaptain = await captainModel.findOne({ email });    

    if (existingCaptain) {
        throw new Error("Captain with this email already exists");
    }

    const captain = await captainModel.create({
        fullname: {
            firstname,
            lastname,
        },
        email,
        password,  
        vehicles: {
            color,
            capacity,
            plate,
            type
        }
    });
    return captain;
}