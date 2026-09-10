const express = require('express');
const ensureAuthenticated = require('../middleware/ensureAuthenticated');
const noteController = require('../controllers/noteController');

const router = express.Router();

router.get('/', ensureAuthenticated, noteController.getUserNotes);
router.post('/', ensureAuthenticated, noteController.createNote);
router.put('/:id', ensureAuthenticated, noteController.updateNote);
router.delete('/:id', ensureAuthenticated, noteController.deleteNote);

module.exports = router;
