const express = require('express');
const Todo = require('../models/Todo');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', auth, async (req, res) => res.json(await Todo.find({ user: req.user.id })));
router.post('/', auth, async (req, res) => res.status(201).json(await Todo.create({ title: req.body.title, user: req.user.id })));
router.put('/:id', auth, async (req, res) => res.json(await Todo.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true })));
router.delete('/:id', auth, async (req, res) => { await Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id }); res.json({ message: 'Task deleted' }); });

module.exports = router;
