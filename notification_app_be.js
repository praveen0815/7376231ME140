const express = require('express');
const loggingMiddleware = require('./loggingMiddleware');

const app = express();
app.use(express.json());
app.use(loggingMiddleware);

const notifications = [
    {
        ID : "d1e638f-1c7a-9f9c-53f3d1766d37",
        Type : "result",
        Message : "mid-sem",
        "Timestamp" : "2024-06-01 T10:00:00Z"
    },
    {
        ID:"d1e638f-1c7a-9f9c-53f3d1766d37",
        Type : "reminder",
        Message : "project deadline",
        "Timestamp" : "2024-06-02 T15:00:00Z"   
    },
    {
        ID:"d1e638f-1c7a-9f9c-53f3d1766d37",
        Type : "alert",
        Message : "exam schedule",
        "Timestamp" : "2024-06-03 T12:00:00Z"   
    }
];      

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Notification server is running' });
});

app.get('/notifications', (req, res) => {
  res.status(200).json(notifications);
});

module.exports = app;