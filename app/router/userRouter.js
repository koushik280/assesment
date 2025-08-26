const express = require('express');
const router = express.Router();
const HomeController = require('../controller/HomeController');
const Auth = require('../middleware/tokenVerify');

// GET routes
router.get('/login', HomeController.getLoginPage);
router.get('/register', HomeController.getRegisterPage);
router.get('/dashboard',Auth,HomeController.dashboard)

// POST routes
router.post('/register', HomeController.register);
router.post('/login', HomeController.postLogin);
router.get('/logout', HomeController.logout);


module.exports = router;
