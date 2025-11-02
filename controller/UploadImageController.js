const ethers = require('ethers');
const UserModel = require('../models/User');
const pinataSDK = require('@pinata/sdk');
const { PINATA_API_KEY, PINATA_SECRET_KEY } = require('../config/ServerConfig');
const {generateEncryptionKey} = require('../utils/GenerateKey');
const {encryptFile} = require('../utils/Encryption');

async function UploadImageController(req, res, next) {
    try {
        // let userAddress = "0xc01c4679a16e031b4bf2aef4d90154ebbd25888a";
        let userAddress = req.address;
        userAddress = userAddress.toLowerCase();
        const user= await UserModel.findOne({userAddress : userAddress});

        if(!user){
            throw new Error("User does't exist");
        }

        if(user.encryptionKey === null){
            const encryptionKey = generateEncryptionKey(32);
            user.encryptionKey = encryptionKey;
            user.save();
        }

        const { encryptedData, iv } = encryptFile(req.file.buffer, user.encryptionKey);

        // console.log('\nencryptedData: ', encryptedData);

        const pinata = new pinataSDK({pinataApiKey : PINATA_API_KEY, pinataSecretApiKey : PINATA_SECRET_KEY});
        const pinRes = await pinata.testAuthentication();
        console.log('pinata: ', pinRes);

        const pinataRes = await pinata.pinJSONToIPFS({encryptedData, iv});

        console.log('\nPinata Uploaded response: ', pinataRes);

        res.status(200).json({
            ipfsHash : pinataRes.IpfsHash
        });

    } catch (error) {
        console.log('error in /uploadImage: ',error);
        // res.status(500).json({
        //     message : "Internal Server Error"
        // });
    }
}

module.exports = { UploadImageController };