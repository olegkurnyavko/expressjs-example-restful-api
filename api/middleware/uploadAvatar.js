// Это middleware потом добавим в маршрут для загрузки фотографии.

const multer = require('multer');
const path    = require('path');

// Настройки хранилища
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads/')); // путь к папке
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// Фильтрация — разрешаем только изображения
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Можно загружать только изображения!'), false);
};

// Лимит по размеру
const limits = { fileSize: 5 * 1024 * 1024 }; // 5 МБ

// Имя поля в форме загрузки файла
const fieldName = 'avatar';

module.exports = multer({ storage, fileFilter, limits }).single(fieldName);