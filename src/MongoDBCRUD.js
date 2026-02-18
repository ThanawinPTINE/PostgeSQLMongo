const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

// ลบการเชื่อมต่อที่ไม่จำเป็นและแก้ไข Option ของ mongoose
mongoose.connect("mongodb://admin:GRInfp44296@node86039-env-1169850.proen.app.ruk-com.cloud:11763")
    .then(() => console.log("เชื่อมต่อ MongoDB สำเร็จ!"))
    .catch((err) => console.error("ไม่สามารถเชื่อมต่อ MongoDB ได้:", err.message));

const Book = mongoose.model('Book', {
    id: {
        type: Number,
        unique: true,
        required: true,
    },
    title: String,
    author: String,
});

const app = express();
app.use(bodyParser.json());

app.post("/books", async (req, res) => {
    try {
        const lastBook = await Book.findOne().sort({ id: -1 });
        const nextId = lastBook ? lastBook.id + 1 : 1;
        
        const book = new Book({
            id: nextId,
            ...req.body,
        });
        await book.save();
        res.send(book);
    } catch (error) {
        res.status(500).send(error);
    }
});

app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.send(books);
    } catch (error) {
        res.status(500).send(error);
    }
});

app.get("/books/:id", async (req, res) => {
    try {
        const book = await Book.findOne({ id: req.params.id });
        if (!book) return res.status(404).send({ message: "ไม่พบหนังสือนี้" });
        res.send(book);
    } catch (error) {
        res.status(500).send(error);
    }
});

app.put("/books/:id", async (req, res) => {
    try {
        const book = await Book.findOneAndUpdate({ id: req.params.id }, req.body, {
            new: true,
        });
        if (!book) return res.status(404).send({ message: "ไม่พบหนังสือนี้" });
        res.send(book);
    } catch (error) {
        res.status(500).send(error);
    }
});

// แก้ไขคำสั่งจากการค้นหา (findOneAndUpdate) เป็นการลบ (findOneAndDelete)
app.delete("/books/:id", async (req, res) => {
    try {
        const book = await Book.findOneAndDelete({ id: req.params.id });
        if (!book) return res.status(404).send({ message: "ไม่พบหนังสือนี้" });
        res.send({ message: "ลบหนังสือเรียบร้อยแล้ว", book });
    } catch (error) {
        res.status(500).send(error);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});