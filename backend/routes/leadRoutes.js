const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/leadController");

router.post("/", ctrl.createLead);
router.get("/", ctrl.getLeads);
router.put("/:id", ctrl.updateLead);
router.delete("/:id", ctrl.deleteLead);
router.patch("/:id/status", ctrl.updateStatus);

module.exports = router;