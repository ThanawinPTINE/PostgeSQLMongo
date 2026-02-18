// axios.js
const express = require('express');
const path = require("path");
const axios = require('axios');
const app = express();
var bodyParser = require('body-parser');

// Base URL for the API
const base_url = "http://localhost:3000";

// --- แก้ไขจุดที่ 1: Path ของ Views ---
// ถ้าไฟล์ axios.js อยู่ในโฟลเดอร์ src ให้ถอยกลับ 1 ขั้น (..) แล้วเข้า folder views
app.set("views", path.join(__dirname, "..", "views")); 
app.set('view engine', 'ejs');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get("/", async (req, res) => {
    try {
        // --- แก้ไขจุดที่ 2 & 3: URL เป็นตัวเล็ก และชื่อไฟล์ View เป็น book ---
        const response = await axios.get(base_url + "/books"); 
        res.render("book", { books: response.data }); 
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.get("/book/:id", async (req, res) => {
    try {
        const response = await axios.get(base_url + "/books/" + req.params.id);
        res.render("book", { book: response.data });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.get("/create", (req, res) => {
    res.render("create");
});

app.post("/create", async (req, res) => {
    try {
        const data = { title: req.body.title, author: req.body.author };
        await axios.post(base_url + "/books", data); // แก้เป็น /books
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.get("/update/:id", async (req, res) => {
    try {
        const response = await axios.get(
            base_url + "/books/" + req.params.id
        );
        res.render("update", { book: response.data });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.post("/update/:id", async (req, res) => {
    try {
        const data = { title: req.body.title, author: req.body.author };
        await axios.put(base_url + "/books/" + req.params.id, data);
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.get("/delete/:id", async (req, res) => {
    try {
        await axios.delete(base_url + "/books/" + req.params.id);
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.listen(5500, () => {
    console.log('Front-end Server started on port 5500');
});