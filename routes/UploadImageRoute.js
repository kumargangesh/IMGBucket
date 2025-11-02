const express = require('express');
const router = express.Router();
const {UploadImageController} = require('../controller/UploadImageController');
const {UploadUserImage} = require('../middleware/multer');
const {AuthenticateToken} = require('../middleware/AuthenticateToken');

router.post('/uploadImage', AuthenticateToken, UploadUserImage, UploadImageController);

module.exports = router;