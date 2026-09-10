function errorHandler(error, req, res, next) {
	console.error(error);

	if (res.headersSent) {
		return next(error);
	}

	if (req.method === 'GET' && req.accepts('html')) {
		return res.status(500).send('Something went wrong.');
	}

	return res.status(500).json({ error: 'Something went wrong.' });
}

module.exports = errorHandler;
