const ethers = require('ethers');
const UserModel = require('../models/User');
const { recoverAddress } = require('ethers/lib/utils');
const jwt = require('jsonwebtoken');
const {JWT_KEY} = require('../config/ServerConfig');

async function AuthController(req, res) {
    try {
        const { signature } = req.body;
        const {address} = req.query;

        if (!signature) {
            throw new Error("Signature is invalid");
        }

        const recoveredAddress = ethers.utils.verifyMessage('welcome to IMGBucket', signature);

        if(address.toLowerCase() === recoveredAddress.toLowerCase()){

            const address = recoveredAddress.toLowerCase();
            const user = await UserModel.findOne({userAddress : address});

            if(!user){
                const newUser = await UserModel.create({userAddress : address});
            }

            const authToken = jwt.sign({
                address
            }, JWT_KEY);

            res.status(200).json({message : "Authentication Successful", authToken});
        }else{
            res.status(400).json({message : "Authentication Failed"});
        }

        console.log("recovered address: ", recoveredAddress);

    } catch (error) {
        console.log(error);
        res.status(500).json({message : "Internal Server Error"});
    }
}

module.exports = { AuthController };