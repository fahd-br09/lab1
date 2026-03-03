import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const tasks = [];

router.use(authenticate);

router.post('/', (req, res) => {
  const { title, description } = req.body;
  
  const task = {
    id: Date.now().toString(),
    userId: req.userId,
    title,
    description,
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

router.get('/', (req, res) => {
  const userTasks = tasks.filter(t => t.userId === req.userId);
  res.json(userTasks);
});

router.put('/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id && t.userId === req.userId);
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  Object.assign(task, req.body);
  res.json(task);
});

router.delete('/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id && t.userId === req.userId);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(index, 1);
  res.json({ message: 'Task deleted' });
});

export default router;
