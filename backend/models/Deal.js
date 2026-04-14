const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a deal title']
  },
  value: {
    type: Number,
    required: [true, 'Please add a deal value']
  },
  expectedCloseDate: {
    type: Date,
    required: true
  },
  stage: {
    type: String,
    enum: ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed-Won', 'Closed-Lost'],
    default: 'Lead'
  },
  customer: {
    type: mongoose.Schema.ObjectId,
    ref: 'Customer',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Deal', dealSchema);
