function authCookie(req, res, next) {
    if (!req.cookies.user) return res.redirect("/");
    req.userId = req.cookies.user;
    next();
}

module.exports = { authCookie };