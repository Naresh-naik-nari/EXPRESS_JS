const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getLogs,
  createLog,
  updateLog,
  deleteLog
} = require('../controllers/logscontrolles');

// All routes require authentication
router.use(auth);

// Routes
router.get('/', getLogs);
router.post('/', createLog);
router.put('/:id', updateLog);
router.delete('/:id', deleteLog);

module.exports = router;
