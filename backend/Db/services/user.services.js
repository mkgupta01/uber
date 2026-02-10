const userModel = require('../../models/user.model')

module.exports.createUser = async ({
    firstName, lastName, email, password
})=>{
    if(!firstName || !email || !password){
        throw new Error("All fields are required")
    }

    const existingUser = await userModel.findOne({email})
    if(existingUser){
        throw new Error("User already exists")
    }

    const user = new userModel.create({
        fullname : {
            firstName, lastName 
        },
        email,
        password 
    })

    return user;

}