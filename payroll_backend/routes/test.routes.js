const express = require('express');
const router = express.Router();

// test route
router.post('/test', (req, res) => {
  res.json({
    message: 'Route file working',
    data: req.body
  });
});

module.exports = router;