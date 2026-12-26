const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    capacity: { type: Number, required: true },
    amenities: [String],
    images: [String],
    isAvailable: { type: Boolean, default: true }
});

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a hotel name']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    location: {
        city: { type: String, required: true },
        country: { type: String, required: true },
        address: { type: String }
    },
    rating: {
        type: Number,
        default: 0
    },
    amenities: [String],
    images: [String],
    rooms: [roomSchema],
    adminId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);
