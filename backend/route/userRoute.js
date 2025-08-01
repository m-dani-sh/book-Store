const express = require('express');
const router = express.Router();
const usercontroller = require('../controller/userController.js');

router.post('/login',usercontroller.loginUser)
router.post('/signup',usercontroller.createUser)

module.exports = router;
