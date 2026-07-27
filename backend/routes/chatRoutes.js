const express = require('express');
const router = express.Router();
const { getChatMessages, saveMessage } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, saveMessage);

router.route('/:room')
    .get(protect, getChatMessages);

module.exports = router;
