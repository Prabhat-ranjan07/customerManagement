const Customer = require('../models/Customer');
const Deal = require('../models/Deal');
const Task = require('../models/Task');

exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Basic Counts
    const customerCount = await Customer.countDocuments({ assignedTo: userId });
    
    // 2. Deal Metrics
    const deals = await Deal.find({ assignedTo: userId });
    
    let activeDealsCount = 0;
    let activeDealsValue = 0;
    let wonDealsCount = 0;
    let wonDealsValue = 0;
    
    const pipelineData = {
      Lead: 0, Qualified: 0, Proposal: 0, Negotiation: 0, 'Closed-Won': 0, 'Closed-Lost': 0
    };

    deals.forEach(deal => {
      pipelineData[deal.stage] += deal.value;
      
      if (deal.stage === 'Closed-Won') {
        wonDealsCount++;
        wonDealsValue += deal.value;
      } else if (deal.stage !== 'Closed-Lost') {
        activeDealsCount++;
        activeDealsValue += deal.value;
      }
    });

    const winRate = deals.length > 0 ? Math.round((wonDealsCount / deals.length) * 100) : 0;

    // 3. Task Metrics
    const pendingTasksCount = await Task.countDocuments({ assignedTo: userId, status: { $ne: 'Completed' } });

    res.json({
      summary: {
        totalCustomers: customerCount,
        activeDealsValue,
        pendingTasks: pendingTasksCount,
        winRate
      },
      pipelineData: [
        { name: 'Lead', value: pipelineData['Lead'] },
        { name: 'Qualified', value: pipelineData['Qualified'] },
        { name: 'Proposal', value: pipelineData['Proposal'] },
        { name: 'Negotiation', value: pipelineData['Negotiation'] }
      ],
      winLossData: {
        won: wonDealsCount,
        lost: deals.length - activeDealsCount - wonDealsCount
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
