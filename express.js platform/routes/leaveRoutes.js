
const express = require("express");

const router = express.Router();

const {
  applyLeave,
  getLeaves,
  updateLeaveStatus
} = require("../Controller/leaveController");

router.post("/apply", applyLeave);

router.get("/", getLeaves);

router.put("/:id", updateLeaveStatus);

module.exports = router;
