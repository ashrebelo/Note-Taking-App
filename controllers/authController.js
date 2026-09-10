// Code from Poke Dex from class
const passport = require('passport');

const googleLogin = passport.authenticate('google', {
	scope: ['profile', 'email'],
});

const googleCallback = passport.authenticate('google', {
	failureRedirect: '/',
});

const googleCallbackRedirect = (req, res) => {
	res.redirect('/');
};

const logout = (req, res, next) => {
	req.logout((error) => {
		if (error) {
			return next(error);
		}

		return res.redirect('/');
	});
};

module.exports = {
	googleLogin,
	googleCallback,
	googleCallbackRedirect,
	logout,
};
