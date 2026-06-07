const mysql = require("mysql2");
require("dotenv").config();

// Tạo pool kết nối MySQL để tái sử dụng kết nối
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Xuất promise API để dùng async/await
module.exports = db.promise();