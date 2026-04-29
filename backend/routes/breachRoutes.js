const express = require('express');
const { checkEmailBreaches, getDashboardData, protect } = require('../controllers/breachController');

const router = express.Router();

router.post('/check', protect, checkEmailBreaches);
router.get('/dashboard', protect, getDashboardData);

// Also allow public checking if user is not logged in (optional)
router.post('/public-check', checkEmailBreaches);

module.exports = router;
