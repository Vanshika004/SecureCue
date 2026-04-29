const User = require('../models/User');
const { checkBreaches, calculateRiskScore, generateRecommendations } = require('../services/hibpService');
const jwt = require('jsonwebtoken');

// Middleware to protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized' });
  }
};

// @desc    Check email for breaches
// @route   POST /api/breaches/check
// @access  Private (or Public if we allow guests, but requirement says User dashboard)
exports.checkEmailBreaches = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide an email' });
    }

    // Call HIBP API
    const breaches = await checkBreaches(email);
    
    // Calculate Score
    const score = calculateRiskScore(breaches);
    
    // Determine risk level
    let riskLevel = 'Low Risk';
    if (score >= 4 && score <= 7) riskLevel = 'Medium Risk';
    if (score >= 8) riskLevel = 'High Risk';

    // Generate recommendations
    const recommendations = generateRecommendations(breaches);

    // If user is logged in, update their dashboard data
    if (req.user) {
      // Find the user by ID and update their record
      // We don't store plain email, but we update the current logged in user's data
      // For a real app, you might only update if the email matches their profile email,
      // but here we just update their latest scan results.
      await User.findByIdAndUpdate(req.user._id, {
        lastRiskScore: score,
        lastBreachesCount: breaches.length,
        knownBreaches: breaches
      });
    }

    res.status(200).json({
      success: true,
      data: {
        emailMonitored: email, // frontend will display this
        breachesCount: breaches.length,
        breaches,
        riskScore: score,
        riskLevel,
        recommendations
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error while checking breaches' });
  }
};

// @desc    Get user dashboard data
// @route   GET /api/breaches/dashboard
// @access  Private
exports.getDashboardData = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    let riskLevel = 'Low Risk';
    if (user.lastRiskScore >= 4 && user.lastRiskScore <= 7) riskLevel = 'Medium Risk';
    if (user.lastRiskScore >= 8) riskLevel = 'High Risk';

    const recommendations = generateRecommendations(user.knownBreaches);

    res.status(200).json({
      success: true,
      data: {
        breachesCount: user.lastBreachesCount,
        breaches: user.knownBreaches,
        riskScore: user.lastRiskScore,
        riskLevel,
        recommendations
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
