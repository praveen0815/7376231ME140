const notificationApp = require('./notification_app_be');
const maintenanceSchedulerApp = require('./vechile_maintence_scheduler');

const express = require('express');
const mainApp = express();

// Mount the applications
mainApp.use('/api/notifications', notificationApp);
mainApp.use('/api/maintenance', maintenanceSchedulerApp);

mainApp.get('/', (req, res) => {
  res.status(200).json({ 
    message: 'Vehicle Notification & Maintenance System API',
    endpoints: {
      notifications: '/api/notifications',
      maintenance: '/api/maintenance'
    }
  });
});

const port = process.env.PORT || 3000;
mainApp.listen(port, () => {
  console.log(`🚀 Main server running on port ${port}`);
  console.log(`📋 Notifications: http://localhost:${port}/api/notifications`);
  console.log(`🔧 Maintenance: http://localhost:${port}/api/maintenance`);
});

module.exports = mainApp;
