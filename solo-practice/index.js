require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// হেলথ চেক
app.get('/', (req, res) => {
  res.send('Solo Practice Server is running!');
});

// সব টাস্ক দেখা
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// নতুন টাস্ক তৈরি করা
app.post('/tasks', async (req, res) => {
  try {
    const { title } = req.body;
    const task = await prisma.task.create({
      data: { title },
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});