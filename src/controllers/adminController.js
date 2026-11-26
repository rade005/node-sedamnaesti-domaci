
const User = require("../models/userModel");
module.exports = {

    testAdminPage: async (req, res) => {
        try {
            const users = await User.getAllUsers();
            return res.render("admin", {
                adminName: req.session.userName,
                role: req.session.role,
                users
            })
        } catch (err) {
            console.error("Admin page error", err);
            return res.status(500).send("Greska na admin stranici");
        }
    }
};