const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');

router.post('/add', feedbackController.addFeedback);
router.get('/all', feedbackController.getAllFeedback);
router.delete('/:id', feedbackController.deleteFeedback);

module.exports = router;