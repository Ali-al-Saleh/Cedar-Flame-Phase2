const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use('/images', express.static('images'));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "cedar_flame_db"
});

db.connect((err) => {
    if(err) console.error("Error connecting to MySQL:", err);
    else console.log("Connected to MySQL Database");
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'images');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });


// 1. AUTH APIs
app.post('/signup', (req, res) => {
    const sql = "INSERT INTO users (name, email, password, role) VALUES (?)";
    const values = [req.body.name, req.body.email, req.body.password, 'user'];
    db.query(sql, [values], (err, data) => {
        if(err) return res.json("Error");
        return res.json({Status: "Success"});
    });
});

app.post('/login', (req, res) => {
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(sql, [req.body.email, req.body.password], (err, data) => {
        if(err) return res.json("Error");
        if(data.length > 0) {
            return res.json({Status: "Success", role: data[0].role, id: data[0].id});
        } else {
            return res.json("Fail");
        }
    });
});

// 2. MENU APIs (CRUD)

app.get('/menu', (req, res) => {
    const sql = "SELECT * FROM menu";
    db.query(sql, (err, data) => {
        if(err) return res.json("Error");
        return res.json(data);
    });
});

// CREATE: Add new item (with Image)
app.post('/create', upload.single('image'), (req, res) => {
    const sql = "INSERT INTO menu (name, description, price, category, image) VALUES (?)";
    const values = [
        req.body.name,
        req.body.description,
        req.body.price,
        req.body.category,
        req.file.filename
    ];
    db.query(sql, [values], (err, data) => {
        if(err) return res.json("Error");
        return res.json({Status: "Success"});
    });
});

// UPDATE: Edit item details
app.put('/update/:id', (req, res) => {
    const sql = "UPDATE menu SET name=?, description=?, price=?, category=? WHERE id=?";
    const values = [req.body.name, req.body.description, req.body.price, req.body.category];
    const id = req.params.id;
    db.query(sql, [...values, id], (err, data) => {
        if(err) return res.json("Error");
        return res.json({Status: "Success"});
    });
});

// DELETE: Remove item
app.delete('/delete/:id', (req, res) => {
    const sql = "DELETE FROM menu WHERE id = ?";
    const id = req.params.id;
    db.query(sql, [id], (err, data) => {
        if(err) return res.json("Error");
        return res.json({Status: "Success"});
    });
});

app.post('/place-order', (req, res) => {
    console.log("Received Order Request:", req.body);

    const sql = "INSERT INTO orders (user_id, total_amount, order_details, status) VALUES (?, ?, ?, ?)";
    const values = [
        req.body.user_id,
        req.body.total_amount,
        req.body.order_details,
        'pending'
    ];

    db.query(sql, values, (err, data) => {
        if(err) {
            console.error("Database Error:", err);
            return res.json("Error");
        }
        console.log("Order Saved Successfully!");
        return res.json({Status: "Success"});
    });
});

app.listen(8081, () => {
    console.log("Listening on port 8081...");
});  