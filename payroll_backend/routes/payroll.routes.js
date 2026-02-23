const express = require('express');
const router = express.Router();

const payrollController = require('../controllers/payroll.controller');

// ✅ change POST → GET
router.get(
  '/generate/:emp_id/:month',
  payrollController.generatePayroll
);

module.exports = router;