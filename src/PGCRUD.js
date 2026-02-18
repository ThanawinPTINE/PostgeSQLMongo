const express = require('express');
const Sequelize = require('sequelize'); // ประกาศตัวแปรชื่อ Sequelize
const app = express();
// parse incoming requests
app.use(express.json());

// set db url
// หมายเหตุ: URL นี้เป็นข้อมูลสำคัญ ไม่ควรเปิดเผยในที่สาธารณะครับ
const dbUrl = 'postgres://webadmin:TYNxpb98421@node84783-env-1169850.proen.app.ruk-com.cloud:11727/books';

// create a connection to the database
const sequelize = new Sequelize(dbUrl);

const Book = sequelize.define('Book', {
    id: {
        type: Sequelize.INTEGER, // แก้จาก Sequlize เป็น Sequelize
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: Sequelize.STRING, // แก้จาก Sequlize เป็น Sequelize
        allowNull: false
    },
    author: {
        type: Sequelize.STRING, // แก้จาก Sequlize เป็น Sequelize
        allowNull: false
    }
});

// ควรใช้ .then() เพื่อให้มั่นใจว่า Database sync เสร็จก่อนเริ่มรับ Request
sequelize.sync().then(() => {
    console.log('Database synced');
}).catch(err => {
    console.error('Error syncing database:', err);
});

app.get("/books", (req, res) => {
    Book.findAll().then(books => {
        res.json(books);
    }).catch(err => {
        res.status(500).send(err);
    });
});

app.get('/books/:id', (req, res) => {
    Book.findByPk(req.params.id).then(book => {
        if (!book) {
            res.status(404).send('Book not found');
        } else {
            res.json(book);
        }
    }).catch(err => {
        res.status(500).send(err);
    });
});

app.post('/books', (req, res) => {
    Book.create(req.body).then(book => {
        res.send(book);
    }).catch(err => {
        res.status(500).send(err);
    });
});

app.put('/books/:id', (req, res) => {
    Book.findByPk(req.params.id).then(book => {
        if (!book) {
            res.status(404).send('Book not found');
        } else {
            book.update(req.body).then(() => {
                res.send(book);
            }).catch(err => {
                res.status(500).send(err);
            });
        }
    }).catch(err => {
        res.status(500).send(err);
    });
});

app.delete('/books/:id', (req, res) => {
    Book.findByPk(req.params.id).then(book => {
        if (!book) {
            res.status(404).send('Book not found');
        } else {
            book.destroy().then(() => {
                res.send({});
            }).catch(err => {
                res.status(500).send(err);
            });
        }
    }).catch(err => {
        res.status(500).send(err);
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});