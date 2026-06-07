const router = require("express").Router();
const comicController = require("./controller");

// Lấy tất cả truyện
router.get("/", comicController.getAllComics);

// Thêm truyện mới
router.post("/", comicController.createComic);

module.exports = router;