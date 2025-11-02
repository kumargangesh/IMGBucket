const UserModel = require('../models/User');
const {Decryption} = require('../utils/Decryption');
const axios = require('axios');
// const {PINATA_GATEWAY_URL} = require('../config/ServerConfig');
const PINATA_GATEWAY_URL = 'https://gateway.pinata.cloud/ipfs/';

const ipfsHashToImage =async(ipfsHash) => {
    const res = await axios(`${PINATA_GATEWAY_URL}${ipfsHash}`);
    return res.data;
}

async function GetImageController(req, res) {
    try {

        // let userAddress = "0xc01c4679a16e031b4bf2aef4d90154ebbd25888a";
        let userAddress = req.address;
        userAddress = userAddress.toLowerCase();
        const user = await UserModel.findOne({ userAddress: userAddress });

        if (!user) {
            throw new Error("User does't exist");
        }

        const {page, limit} = req.query;

        console.log('page and limit:', page, limit);

        const pageNumber = parseInt(page) || 1;
        const limitNumber = parseInt(limit) || 1;

        console.log('pageNumber and limitNUmber:', pageNumber, limitNumber);

        if(pageNumber < 1 || limitNumber < 1){
            throw new Error('pagination issue');
        }

        const startIndex = (pageNumber-1) * limitNumber;
        const endIndex = pageNumber * limitNumber;

        const ipfsHashesArray = req.body.slice(startIndex, Math.min(req.body.length, endIndex));

        console.log('sliced ipshHashesArray: ', ipfsHashesArray);

        let decryptedImageArray = [];

        if(ipfsHashesArray.length !== 0){
            const encryptedDataArray = await Promise.all(ipfsHashesArray.map(async (ipfsHash) => {
                const res = await ipfsHashToImage(ipfsHash);
                return res;
            }));

            for(const image of encryptedDataArray){
                const decryptedImgData = Decryption(image.encryptedData, image.iv, user.encryptionKey);
                decryptedImageArray.push(decryptedImgData.toString('base64'));
            }

        }
        console.log('image from database: ', decryptedImageArray);

        res.status(200).json({
            message : 'Image recived from Database: ',
            decryptedImageArray
        });

    } catch (error) {
        console.log('error in /getimage: ', error);

    }
}

module.exports = { GetImageController };