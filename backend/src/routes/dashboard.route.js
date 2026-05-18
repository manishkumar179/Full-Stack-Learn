const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { totalEntriesController, totalStudyHoursController, recentTopicsController } = require("../controllers/dashboard.controller");

let router = express.Router();

router.get("/total-entries" , authMiddleware , totalEntriesController);
router.get("/total-hours", authMiddleware , totalStudyHoursController);
router.get("/recent-topics" , authMiddleware , recentTopicsController);

module.exports = router