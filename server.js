const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
const assistantRoutes = require('./routes/assistant');
app.use('/api', assistantRoutes);

app.get('/', (req, res) => {
  res.json({
    message: "স্বাগতম! RepoForge AI Assistant সার্ভারে সফলভাবে যুক্ত হয়েছেন।",
    name: "RepoForge AI Assistant"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
