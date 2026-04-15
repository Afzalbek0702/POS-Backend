export const errorMiddleware = (err, req, res, next) => {
	console.error(err);

	if (err.isJoi) {
		return res.status(400).json({
			message: err?.details?.[0]?.message || err.message || "Unknown error",
		});
	}

	res.status(500).json({
		message: err.message || "Server error",
	});
};
