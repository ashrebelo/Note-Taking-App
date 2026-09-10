const Note = require('../models/Note');
const mongoose = require('mongoose');

async function getUserNotes(req, res, next) {
	try {
		const notes = await Note.find({ userId: req.user._id }).sort({ updatedAt: -1 });

		return res.render('notes', { notes, error: req.query.error });
	} catch (error) {
		return next(error);
	}
}

async function createNote(req, res, next) {
	try {
		const title = (req.body.title || '').trim();
		const content = (req.body.content || '').trim();

		if (!content) {
			return res.redirect(`/notes?error=${encodeURIComponent('Note content is required.')}`);
		}

		await Note.create({
			title,
			content,
			userId: req.user._id,
		});

		return res.redirect('/notes');
	} catch (error) {
		return next(error);
	}
}

async function updateNote(req, res, next) {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(400).json({ error: 'Invalid note ID.' });
		}

		const title = (req.body.title || '').trim();
		const content = (req.body.content || '').trim();

		if (!content) {
			return res.status(400).json({ error: 'Note content is required.' });
		}

		const note = await Note.findOneAndUpdate(
			{ _id: req.params.id, userId: req.user._id },
			{ title, content },
			{ new: true, runValidators: true }
		);

		if (!note) {
			return res.status(404).json({ error: 'Note not found.' });
		}

		return res.json(note);
	} catch (error) {
		return next(error);
	}
}

async function deleteNote(req, res, next) {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(400).json({ error: 'Invalid note ID.' });
		}

		const result = await Note.deleteOne({
			_id: req.params.id,
			userId: req.user._id,
		});

		if (result.deletedCount === 0) {
			return res.status(404).json({ error: 'Note not found.' });
		}

		return res.status(204).send();
	} catch (error) {
		return next(error);
	}
}

module.exports = {
	getUserNotes,
	createNote,
	updateNote,
	deleteNote,
};
