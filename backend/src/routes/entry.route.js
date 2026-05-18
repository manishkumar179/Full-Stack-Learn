const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { createEntryController, getAllEntriesController, getSingleEntryController, updateEntryController, deleteEntryController } = require("../controllers/entry.controller");
const { route } = require("./auth.route");


const router = express.Router();

router.post("/create" , authMiddleware , createEntryController);
router.get("/all" , authMiddleware , getAllEntriesController);
router.get("/:id", authMiddleware , getSingleEntryController);
router.put("/update/:id" , authMiddleware , updateEntryController);
router.delete("/delete/:id" , authMiddleware , deleteEntryController)

module.exports = router