
const Leave = require("../models/Leave");

// Apply Leave
const applyLeave = async (req, res) => {
  try {
    const { name, leaveType, fromDate, toDate, reason } = req.body;

    if (!name || !leaveType || !fromDate || !toDate || !reason) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const start = new Date(fromDate);
    const end = new Date(toDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end < start
    ) {
      return res.status(400).json({
        message: "Invalid leave dates"
      });
    }

    const days =
      Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;

    const leave = await Leave.create({
      name,
      leaveType,
      fromDate: start,
      toDate: end,
      days,
      reason
    });

    res.status(201).json({
      message: "Leave applied successfully",
      leave
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get All Leave Requests
const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });

    res.status(200).json(leaves);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Approve or Reject Leave
const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid leave status"
      });
    }

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!leave) {
      return res.status(404).json({
        message: "Leave request not found"
      });
    }

    res.status(200).json({
      message: "Leave status updated successfully",
      leave
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  applyLeave,
  getLeaves,
  updateLeaveStatus
};
