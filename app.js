const express = require('express');
const path = require('path');
const app = express();

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// ─── Working Hours Middleware ────────────────────────────────────────────────
// Only allow access Monday–Friday, 09:00–17:00
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay();   // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    return next();
  }

  res.status(503).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Closed</title>
      <link rel="stylesheet" href="/css/style.css" />
    </head>
    <body>
      <div class="closed-box">
        <h1>⏰ We're Closed Right Now</h1>
        <p>Our website is available <strong>Monday to Friday, 9:00 AM – 5:00 PM</strong>.</p>
        <p>Please come back during working hours!</p>
      </div>
    </body>
    </html>
  `);
});

// ─── Routes ──────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
