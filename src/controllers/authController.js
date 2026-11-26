
const db = require("../services/db");
const bcrypt = require("bcrypt");
const { saveErrorAndRedirect } = require("../helpers/sessionHelper");
const User = require("../models/userModel");

const ADMIN_SECRET = "ADMIN_SIFRA";

module.exports = {

    login: async (req, res) => {
        try {
            const {email, password} = req.body;
            const rows = await User.getByEmail(email);

            if (rows.length < 1) {
                return saveErrorAndRedirect(req, res, "/login", "This email doesn't exist in our database");
            }
            const user = rows[0];
            const validPassword = await bcrypt.compare(password, user.password);

            if (!validPassword) {
                return saveErrorAndRedirect(req, res, "/login", "Invalid password");
            }

            req.session.userId = user.id;
            req.session.userName = user.name;
            req.session.loggedIn = true;
            req.session.role = user.role;

            return req.session.save(() => {
                res.redirect(user.role ==="admin" ? "/admin" : "/dashboard");
            })
        } catch (error) {
            console.error("Login error", error);
            return res.status(500).send("Greska pri prijavi");
        }
    },

    register: async (req, res) => {
      try {
          const { name, email, password } = req.body;
          const rows = await User.getByEmail(email);

        if(rows.length >= 1){
            return saveErrorAndRedirect(req, res, "/register", "This email is already taken");
        }

        const role = password === ADMIN_SECRET ? "admin" : "user";
        const newUserId = await User.create(name, email, password, role);

        req.session.userId = newUserId;
        req.session.userName = name;
        req.session.loggedIn = true;
        req.session.role = role;

        return req.session.save(() => {
            res.redirect(role === "admin" ? "/admin" : "/dashboard");
        });
    } catch (error) {
      console.error("Register error", error);
      return res.status(500).send("Greska pri registraciji");}
    },

    logout: (req, res) => {
        req.session.destroy(() => {
            res.redirect("/");
        });
    }
}