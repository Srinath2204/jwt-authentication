const { body } = require("express-validator");
const { user } = require("../models");

const checkDuplicateUserName = async (userName) => {
    const existingUserName = await user.findOne({ 'userName': { $regex: new RegExp(`^${userName}$`, 'i') } });
    if (existingUserName) {
        throw new Error('User name already exists.');
    }
    return true;
}

const checkDuplicateEmail = async (email) => {
    const existingEmail = await user.findOne({ 'email': email});
    if (existingEmail) {
        throw new Error('Email already exists.');
    }
    return true;
}


exports.userNameEmailValidator = [
    body('userName').trim().notEmpty().withMessage('username cannot be empty').bail().custom(checkDuplicateUserName),
    body('email').trim().notEmpty().withMessage('Email cannot be empty').isEmail().custom(checkDuplicateEmail),
    body('password').trim().notEmpty().withMessage('Password cannot be empty'),
    body('role').trim().notEmpty().withMessage('Role cannot be empty')
]

exports.userNamePasswordValidator = [
    body('userName').trim().notEmpty().withMessage('username cannot be empty'),
    body('password').trim().notEmpty().withMessage('Password cannot be empty')
]