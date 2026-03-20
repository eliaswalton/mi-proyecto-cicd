require('dotenv').config();
const express = require('express');
const { initDB } = require('./db/connection');
const tasksRouter = require('./routes/tasks');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use('/api/tasks', tasksRouter);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  initDB().then(() => {
    app.listen(PORT, () => {
      process.stdout.write('Server running on port ' + PORT + '\n');
    });
  });
}

module.exports = app;