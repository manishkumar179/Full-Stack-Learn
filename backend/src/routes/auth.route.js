const express = require("express");
const { registerController, loginController, getProfile } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

let router = express.Router();

router.post("/register" ,registerController);
router.post("/login" ,loginController);
router.get("/profile",authMiddleware ,getProfile);

module.exports = router