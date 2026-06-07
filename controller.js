const db = require("./db");

// Lấy danh sách truyện
exports.getAllComics = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM comics ORDER BY id DESC"
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Thêm truyện mới
exports.createComic = async (req, res) => {
  try {
    const { title, description, cover_image } = req.body;

    await db.query(
      `INSERT INTO comics
      (title, description, cover_image)
      VALUES (?, ?, ?)`,
      [title, description, cover_image]
    );

    res.json({
      message: "Comic created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};