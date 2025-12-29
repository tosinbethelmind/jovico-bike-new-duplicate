const express = require('express');
const path = require('path');
const app = express();

// The port is injected by Hostinger's environment, or defaults to 3000
const port = process.env.PORT || 3000;

// Serve static files from the 'dist' directory (Vite's default build output)
app.use(express.static(path.join(__dirname, 'dist')));

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});