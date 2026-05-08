const express = require('express');
const loggingMiddleware = require('./loggingMiddleware');

const app = express();
app.use(express.json());
app.use(loggingMiddleware);

const depots = [
  { id: 1, mechanicalHours: 60 },
  { id: 2, mechanicalHours: 135 },
  { id: 3, mechanicalHours: 188 },
  { id: 4, mechanicalHours: 97 },
  { id: 5, mechanicalHours: 164 }
];

const maintenanceTasks = [
  { taskId: '246e638f-1c7a-9f9c-53f3d1766d37', duration: 1, impact: 5 },
  { taskId: '134e791f-1c7a-9f9c-53f3d1766d37', duration: 2, impact: 4 },
  { taskId: '873b221a-4a12-4e11-8f9a-11ab22334455', duration: 3, impact: 3 },
  { taskId: '1f2d3c4b-5a6e-7f81-9a10-b11c12d13e14', duration: 4, impact: 2 },
  { taskId: '9a8b7c6d-5e4f-3210-aaaa-bbbbccccdddd', duration: 5, impact: 1 },
  { taskId: '55aa66bb-77cc-88dd-99ee-001122334455', duration: 6, impact: 5 },
  { taskId: '11223344-5566-7788-99aa-bbccddeeff00', duration: 7, impact: 4 }
];

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Vehicle maintenance scheduler running' });
});

app.get('/depots', (req, res) => {
  res.status(200).json(depots);
});

app.get('/maintenance-tasks', (req, res) => {
  res.status(200).json(maintenanceTasks);
});

module.exports = app;
