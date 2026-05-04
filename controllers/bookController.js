const Book = require('../models/Book');

const createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllBooks = async (req, res) => {
    try {
        const { genre, sort, order, page = 1, limit = 10 } = req.query;

        const filter = {};
        if (genre) filter.genre = genre;

        const sortObj = {};
        if (sort) sortObj[sort] = order === 'desc' ? -1 : 1;

        const skip = (page - 1) * limit;

        const books = await Book.find(filter)
            .sort(sortObj)
            .limit(Number(limit))
            .skip(skip)
            .populate('author', 'name country');

        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate('author');
        if (!book) return res.status(404).json({ error: 'cant found' });
        res.json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!book) return res.status(404).json({ error: 'cant found' });
        res.json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) return res.status(404).json({ error: 'cant found' });
        res.json({ message: 'deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createBook, getAllBooks, getBookById, updateBook, deleteBook };