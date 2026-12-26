const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const Razorpay = require('razorpay');

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key_id',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret'
});

// @desc    Create new booking & Razorpay order
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
    try {
        const { hotelId, roomId, checkInDate, checkOutDate, totalAmount } = req.body;

        const hotel = await Hotel.findById(hotelId);
        if (!hotel) {
            return res.status(404).json({ success: false, message: 'Hotel not found' });
        }

        // Mocking Razorpay order creation
        let order;
        if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_ID !== 'your_razorpay_key_id') {
            order = await razorpay.orders.create({
                amount: totalAmount * 100, // Amount in paise
                currency: 'INR',
                receipt: `receipt_order_${Date.now()}`
            });
        } else {
            // Mock order
            order = { id: `order_mock_${Date.now()}`, amount: totalAmount * 100 };
        }

        const booking = await Booking.create({
            user: req.user.id,
            hotel: hotelId,
            room: roomId,
            checkInDate,
            checkOutDate,
            totalAmount,
            paymentDetails: {
                razorpayOrderId: order.id,
                status: 'pending'
            }
        });

        res.status(201).json({ success: true, data: booking, order });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
exports.getMyBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('hotel', 'name location images');
        res.status(200).json({ success: true, count: bookings.length, data: bookings });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Verify payment
// @route   POST /api/bookings/verify
// @access  Private
exports.verifyPayment = async (req, res, next) => {
    try {
        const { razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId } = req.body;
        
        // In a real app, verify signature using crypto module and Razorpay secret
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        booking.paymentDetails.razorpayPaymentId = razorpayPaymentId;
        booking.paymentDetails.razorpaySignature = razorpaySignature;
        booking.paymentDetails.status = 'successful';
        booking.status = 'confirmed';
        
        await booking.save();

        res.status(200).json({ success: true, data: booking });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
