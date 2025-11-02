const express = require('express');
const router = express.Router();
const {AuthController} = require('../controller/AuthController');

router.post('/authentication', AuthController);

module.exports = router;