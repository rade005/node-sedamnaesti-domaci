
module.exports = {
    auth: (req, res, next) => {
        if (!req.session || !req.session.userId) {
            return res.redirect("/login");
        }
        next();
    },

    guest: (req, res, next) => {
        if (req.session && req.session.userId) {
            return res.redirect("/dashboard");
        }
        next();
    },

    admin: (req, res, next) => {
       const isLoggedIn = Boolean(req.session && req.session.userId);
       const isAdmin = req.session && req.session.role === "admin";
        if(!isLoggedIn || !isAdmin) {
            return res.redirect("/login");
        }
        next();
    }
};