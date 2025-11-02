require('dotenv').config()

module.exports = {
    MONGODB_URL : process.env.MONGODB_URL,
    PORT : process.env.PORT || 3000,
    PINATA_API_KEY : process.env.PINATA_API_KEY,
    PINATA_SECRET_KEY : process.env.PINATA_SECRET_KEY,
    JWT_KEY : process.env.JWT_KEY,
    // PINATA_GATEWAY_URL : process.env.PINATA_GATEWAY_URL
    // JWT_KEY : process.env.JWT_KEY
};