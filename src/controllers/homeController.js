


module.exports = {
    showHome: (req, res) => {
        const status = req.session && req.session.userId
        ? `Ulogovan: ${req.session.userName || "Korisnik"} (role: ${req.session.role})`
            : "Nisi ulogovan (gost)";

        res.send(
            `<h1>Glavna stranica</h1>
             <p>${status}</p>
             <a href="/register">Register</a> |
             <a href="/login">Login</a> |
             <a href="/dashboard">Dashboard</a> |
             <a href="/admin">Admin stranica</a> |
             <a href="/auth/logout">Logout</a> |`
        )
    },

    showLogin: (req, res) => {
        const error = req.session.error;
        req.session.error = null;
        res.render('login', {error});

    },

    showRegister: (req, res) => {
        const error = req.session.error;
        req.session.error = null;
        res.render('register', {error});
    },

    showDashboard: (req, res) => {
        res.render('dashboard');
    },

    showSettings: (req, res) => {
        res.render('settings');
    }
};