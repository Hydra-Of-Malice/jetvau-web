// Student sign-up and online payment are switched off while the site is informational only.
// Set ENABLE_ACCOUNTS=true in the backend environment to turn them back on.
module.exports = function accountsEnabled(req, res, next) {
    if (process.env.ENABLE_ACCOUNTS === "true") return next();
    return res.status(503).json({
        error: "Online registration and payment are not available right now. Please contact us on WhatsApp.",
    });
};
