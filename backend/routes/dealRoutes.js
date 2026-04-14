const express = require('express');
const { getDeals, createDeal, updateDealStage, deleteDeal } = require('../controllers/dealController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getDeals)
  .post(protect, createDeal);

router.route('/:id')
  .put(protect, updateDealStage)
  .delete(protect, deleteDeal);

module.exports = router;
