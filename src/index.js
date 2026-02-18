// index.js
const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const path = require("path");
const app = express();

// Base URL for the API (เปลี่ยนลิงก์อาจารย์เป็น Localhost port 3000 หรือ port ที่ API เราจะรัน)
const base_url = "http://localhost:3000"; 

app.set("views", path.join(__dirname, "../views")); // แก้ path ให้ตรงกับโฟลเดอร์จริงของเราคือ views
app.set("view engine", "ejs");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '../public')));

app.get("/", async (req, res) => {
    try {
        const response = await axios.get(base_url + "/books");
        res.render("book", { books: response.data });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.get("/create", (req, res) => {
    res.render("create");
});

// ส่วนรับข้อมูลจากฟอร์ม แล้วส่งไปที่ Back-End (API)
app.post("/create", async (req, res) => {
    try {
        const data = { title: req.body.title, author: req.body.author };
        await axios.post(base_url + '/books', data);
        res.redirect("/"); // บันทึกเสร็จแล้วเด้งกลับหน้าแรก
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

// 1. หน้าแสดงฟอร์มแก้ไข (ต้องดึงข้อมูลเก่ามาโชว์ก่อน)
app.get("/update/:id", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/books/' + req.params.id);
        res.render("update", { book: response.data });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

// 2. รับค่าที่แก้แล้ว ส่งไปอัปเดตที่ Back-End
app.post("/update/:id", async (req, res) => {
    try {
        const data = { title: req.body.title, author: req.body.author };
        await axios.put(base_url + '/books/' + req.params.id, data);
        res.redirect("/"); // แก้เสร็จกลับหน้าแรก
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

// Start Front-end Server
app.listen(5500, () => {
    console.log("Front-end running on http://localhost:5500");
});