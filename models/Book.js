const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
    price: { type: Number, required: true },
    genre: { type: String, enum: ['fiction', 'non-fiction', 'fantasy', 'biography', 'science', 'history'] },
    inStock: { type: Boolean, default: true },
    rating: { type: Number, min: 1, max: 5 },
    publishedYear: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);