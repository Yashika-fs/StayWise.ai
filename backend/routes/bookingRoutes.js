const express = require('express');
const { createBooking, getMyBookings, verifyPayment } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.post('/verify', protect, verifyPayment);

module.exports = router;
