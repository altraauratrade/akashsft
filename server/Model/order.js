const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
    plan: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    price: {
        type: String,
        required: true,
    },
    priceValue: {
        type: Number,
        required: true,
    },
    payType: {
        type: String,
        enum: ['btc', 'eth', 'usdt', 'cashapp', 'paypal'],
        required: true,
    },
    orderNumber: {
        type: String,
        required: true,
    },
    orderDate: {
        type: Date,
        default: Date.now,
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'canceled'],
        default: 'pending',
    },
}, { timestamps: true });

const Order = mongoose.model('order', orderSchema);
module.exports = Order;