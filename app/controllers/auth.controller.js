const config = require("../config/auth.config");
const db = require("../models");
const User = db.user;
const Role = db.role;
const { validationResult } = require("express-validator");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.signup = async (req, res) => {
    try {
        const userData = req.body;
        const errors = await validationResult(req);
        if (errors.isEmpty()) {
            const user = new User({
                userName: userData.userName,
                email: userData.email,
                password: bcrypt.hashSync(userData.password, 8)
            })

            const userRoleMapping = await Role.find({ name: { $in: userData.roles } });

            if (userRoleMapping.length === 0) {
                user.roles = userData.role
            }
            else{
                
            }

            console.log("user", user);

            await user.save();
            return res.status(200).send({ message: "User registered successfully!" });
        }
    } catch (error) {
        console.error("Error in registering user", error);
        return res.status(500).send({ message: "Internal error" });
    }
}

exports.signin = async (req, res) => {
    const userData = req.body;
    const errors = validationResult(req);

    if (!errors) {
        const userName = await User.findOne({ 'username': userData.username })
        if (!userName) {
            return res.status(500).send({ message: "Invalid username" });
        }
        const passwordIsValid = bcrypt.compareSync(
            userData.password,
            user.password
        );

        if(!passwordIsValid) {
            return res.status(500).send({ message: "Invalid password" })
        }

        const token = jwt.sign({id: User.id}, config.secret, {algorithm: 'HS256', allowInsecureKeySizes : true, expiresIn : 60});

        let authorities = [];
        User.roles.map((role) => {
            authorities.push(role.name.toUpperCase())
        })
        res.status(200).send({
            id: User._id,
            username : User.userName,
            email : User.email,
            roles : authorities,
            token : token
        })
    }
}