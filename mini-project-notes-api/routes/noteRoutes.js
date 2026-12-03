const express = require('express');
const Note = require('../models/Note');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth, async (req, res) => res.status(201).json(await Note.create({ title: req.body.title, content: req.body.content, user: req.user.id })));
router.get('/', auth, async (req, res) => res.json(await Note.find({ user: req.user.id }).sort({ createdAt: -1 })));
router.put('/:id', auth, async (req, res) => res.json(await Note.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true })));
router.delete('/:id', auth, async (req, res) => { await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id }); res.json({ message: 'Note deleted' }); });

module.exports = router;
