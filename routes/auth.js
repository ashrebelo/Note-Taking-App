//Code from Poke Dex App from class
const express = require('express');
const ensureAuthenticated = require('../middleware/ensureAuthenticated');
const authController = require('../controllers/authController');

const router = express.Router();

router.get('/login', authController.googleLogin);

router.get('/google/callback', authController.googleCallback, authController.googleCallbackRedirect);

router.get('/logout', ensureAuthenticated, authController.logout);

module.exports = router;