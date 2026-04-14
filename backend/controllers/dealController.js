const Deal = require('../models/Deal');

exports.getDeals = async (req, res) => {
  try {
    const deals = await Deal.find({ assignedTo: req.user._id })
      .populate('customer', 'name company email')
      .sort('expectedCloseDate');
    res.json(deals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createDeal = async (req, res) => {
  try {
    const { title, value, expectedCloseDate, stage, customer } = req.body;
    const deal = new Deal({
      title,
      value,
      expectedCloseDate,
      stage,
      customer,
      assignedTo: req.user._id
    });
    const createdDeal = await deal.save();
    
    // Return populated
    const populated = await Deal.findById(createdDeal._id).populate('customer', 'name company');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDealStage = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (deal) {
      if (deal.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized');
      }
      deal.stage = req.body.stage || deal.stage;
      const updated = await deal.save();
      const populated = await Deal.findById(updated._id).populate('customer', 'name company');
      res.json(populated);
    } else {
      res.status(404);
      throw new Error('Deal not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (deal) {
      if (deal.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized');
      }
      await deal.deleteOne();
      res.json({ message: 'Deal removed' });
    } else {
      res.status(404);
      throw new Error('Deal not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
