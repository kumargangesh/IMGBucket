const express = require('express');
const router = express.Router();
const {GetImageController} = require('../controller/GetImageController');
const {AuthenticateToken} = require('../middleware/AuthenticateToken');

router.post('/getimage', AuthenticateToken,GetImageController);

module.exports = router;