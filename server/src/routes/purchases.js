const express = require('express');
const {
  createPurchase,
  getUserPurchases,
  checkPurchase,
  getAllPurchases
} = require('../controllers/purchaseController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, createPurchase);
router.get('/my-purchases', authMiddleware, getUserPurchases);
router.get('/check/:course_id', authMiddleware, checkPurchase);
router.get('/all', authMiddleware, adminMiddleware, getAllPurchases);

module.exports = router;
