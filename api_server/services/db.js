const mysql = require('mysql');
const conn = mysql.createConnection({
 host: "localhost",
 user: "root",
 password: "",
 database: "activity_panel",
});

conn.connect();

module.exports = conn;