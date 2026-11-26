
const router = require("express").Router();
const adminController = require("../controllers/adminController");
const authMiddleware = require("../middlewares/authMiddleware");

router.use(authMiddleware.admin);

router.get("/", adminController.testAdminPage);

module.exports = router;