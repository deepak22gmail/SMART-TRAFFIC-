const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// DB connection
const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "test",
    password: "1234",
    database: "smart_traffic",
    port: 3308
});

db.connect(err => {
    if (err) {
        console.error("DB Error:", err);
        return;
    }
    console.log("✅ MySQL Connected...");
});

// SAVE
app.post("/save", (req, res) => {
    const { id, speed, zone, fine } = req.body;

    const sql = "INSERT INTO violations (vehicle_id, speed, zone, fine) VALUES (?, ?, ?, ?)";
    db.query(sql, [id, speed, zone, fine], err => {
        if (err) return res.send("Error");
        res.send("Saved");
    });
});

// GET ALL
app.get("/violations", (req, res) => {
    db.query("SELECT * FROM violations", (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});

// SEARCH
app.get("/search/:id", (req, res) => {
    db.query(
        "SELECT * FROM violations WHERE vehicle_id = ?",
        [req.params.id],
        (err, result) => {
            if (err) return res.send(err);
            res.json(result);
        }
    );
});

// CHART DATA
app.get("/zone-stats", (req, res) => {
    db.query(
        "SELECT zone, SUM(fine) as totalFine FROM violations GROUP BY zone",
        (err, result) => {
            if (err) return res.send(err);
            res.json(result);
        }
    );
});

app.listen(3500, () => console.log("🚀 Server running on port 3500"));