const Chat = require('../models/Chat');

// @desc    Get messages for a room
// @route   GET /api/chats/:room
// @access  Private
const getChatMessages = async (req, res) => {
    const messages = await Chat.find({ room: req.params.room })
        .populate('sender', 'name')
        .sort({ timestamp: 1 });
    res.json(messages);
};

// @desc    Save a message
// @route   POST /api/chats
// @access  Private
const saveMessage = async (req, res) => {
    const { room, message } = req.body;

    const newMessage = new Chat({
        room,
        sender: req.user._id,
        message
    });

    const savedMessage = await newMessage.save();
    res.status(201).json(savedMessage);
};

module.exports = { getChatMessages, saveMessage };
