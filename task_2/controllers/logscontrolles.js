const Log = require('../models/logs');

const getLogs = async (req, res) => {
  try {
    const { date } = req.query;
    let query = { userId: req.user.userId };

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const logs = await Log.find(query).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    console.error('Get logs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new log
const createLog = async (req, res) => {
  try {
    const { yesterday, today, blockers, date } = req.body;

    if (!yesterday || !today) {
      return res.status(400).json({ message: 'Yesterday and today fields are required' });
    }

    const log = new Log({
      userId: req.user.userId,
      yesterday,
      today,
      blockers: blockers || '',
      date: date ? new Date(date) : new Date()
    });

    await log.save();
    res.status(201).json(log);
  } catch (error) {
    console.error('Create log error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateLog = async (req, res) => {
  try {
    const { id } = req.params;
    const { yesterday, today, blockers } = req.body;

    const log = await Log.findOne({ _id: id, userId: req.user.userId });
    if (!log) {
      return res.status(404).json({ message: 'Log not found' });
    }

    log.yesterday = yesterday || log.yesterday;
    log.today = today || log.today;
    log.blockers = blockers !== undefined ? blockers : log.blockers;

    await log.save();
    res.json(log);
  } catch (error) {
    console.error('Update log error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteLog = async (req, res) => {
  try {
    const { id } = req.params;

    const log = await Log.findOneAndDelete({ _id: id, userId: req.user.userId });
    if (!log) {
      return res.status(404).json({ message: 'Log not found' });
    }

    res.json({ message: 'Log deleted successfully' });
  } catch (error) {
    console.error('Delete log error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
module.exports = { getLogs, createLog, updateLog, deleteLog };

