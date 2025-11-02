const jwt = require('jsonwebtoken');
const {JWT_KEY} = require('../config/ServerConfig');

async function AuthenticateToken(req, res, next) {
    try {
        const authToken = req.headers['x-access-token'];
        if (!authToken) {
            throw new Error("No token found");
        }

        const decodeToken = jwt.verify(authToken, JWT_KEY);
        req.address = decodeToken.address;
        next();
        console.log("decoded address: ",decodeToken);
    } catch (error) {
        console.log(error);
    }
}

module.exports = { AuthenticateToken };