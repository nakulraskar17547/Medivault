const mongoose = require('mongoose');

const accessGrantSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  grantedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  accessType: {
    type: String,
    enum: ['full', 'limited'],
    default: 'full'
  }
}, {
  timestamps: true
});

// Index for efficient queries
accessGrantSchema.index({ patientId: 1, doctorId: 1 });
accessGrantSchema.index({ expiresAt: 1 });

module.exports = mongoose.model('AccessGrant', accessGrantSchema);

