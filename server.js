const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// 1. MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Mirage@123',
    database: 'portfolio_db'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed: ' + err.stack);
        return;
    }
    console.log('✅ Connected to SQL Database.');
});

// 2. Setup Nodemailer (With the SSL/TLS Fix)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'novitremgi7@gmail.com',
        pass: 'hvhv dyyk pwpb sxeq' 
    },
    tls: {
        // This line fixes the "self-signed certificate" error
        rejectUnauthorized: false 
    }
});

// 3. The Route
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    console.log(`📩 New message from ${name}`);

    const sql = "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";
    
    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.error("SQL Error:", err);
            return res.status(500).send({ message: "Error saving to database" });
        }

        const mailOptions = {
            from: 'novitremgi7@gmail.com',
            to: 'novitremgi7@gmail.com',
            replyTo: email, 
            subject: `Portfolio Message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("⚠️ SQL Saved, but Email failed: " + error);
                return res.status(200).send({ message: "Saved to DB, but email failed." });
            }
            console.log('📧 Email sent successfully!');
            res.status(200).send({ message: "Success!" });
        });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});