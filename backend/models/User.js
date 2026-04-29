const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const UserSchema = new mongoose.Schema({
  emailHash: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  lastRiskScore: {
    type: Number,
    default: 0
  },
  lastBreachesCount: {
    type: Number,
    default: 0
  },
  knownBreaches: [{
    Name: String,
    Title: String,
    Domain: String,
    BreachDate: String,
    Description: String,
    DataClasses: [String],
    IsVerified: Boolean
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Static method to hash email
UserSchema.statics.hashEmail = function(email) {
  return crypto.createHash('sha256').update(email.toLowerCase().trim()).digest('hex');
};

// Encrypt password using bcrypt
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
